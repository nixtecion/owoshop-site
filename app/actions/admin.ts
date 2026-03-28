"use server";

import { revalidatePath } from "next/cache";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

async function requireAdmin() {
  const session = await getServerSession(authOptions);
  if (session?.user?.role !== "ADMIN") return null;
  return session;
}

function normalizeProductKind(v: unknown): "key" | "other" {
  return v === "key" ? "key" : "other";
}

export async function setUserBan(userId: string, isBanned: boolean) {
  const session = await requireAdmin();
  if (!session) return { error: "Yetkisiz." };

  await prisma.user.update({
    where: { id: userId },
    data: { isBanned },
  });
  revalidatePath("/admin");
  revalidatePath("/admin/kullanicilar");
  return { ok: true };
}

export async function adjustUserBalance(userId: string, delta: number) {
  const session = await requireAdmin();
  if (!session) return { error: "Yetkisiz." };

  const d = Math.round(delta * 100) / 100;
  if (d === 0) return { error: "Geçersiz tutar." };

  try {
    await prisma.$transaction(async (tx) => {
      const user = await tx.user.findUnique({ where: { id: userId } });
      if (!user) throw new Error("NOT_FOUND");
      const next = user.balance + d;
      if (next < 0) throw new Error("NEG");
      await tx.user.update({
        where: { id: userId },
        data: { balance: next },
      });
      await tx.transaction.create({
        data: {
          userId,
          type: "ADMIN_ADJUST",
          amount: d,
          note: "Admin manuel bakiye düzenlemesi",
        },
      });
    });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "";
    if (msg === "NOT_FOUND") return { error: "Kullanıcı bulunamadı." };
    if (msg === "NEG") return { error: "Bakiye negatif olamaz." };
    return { error: "İşlem başarısız." };
  }

  revalidatePath("/admin");
  revalidatePath("/admin/kullanicilar");
  return { ok: true };
}

export async function createProduct(formData: FormData) {
  const session = await requireAdmin();
  if (!session) return { error: "Yetkisiz." };

  const name = String(formData.get("name") ?? "").trim();
  const price = Number(formData.get("price"));
  const stock = Number(formData.get("stock"));
  const kind = normalizeProductKind(formData.get("kind"));

  if (!name || Number.isNaN(price) || Number.isNaN(stock)) {
    return { error: "Geçersiz alanlar." };
  }
  if (price < 0 || stock < 0) return { error: "Fiyat ve stok negatif olamaz." };

  await prisma.product.create({
    data: { name, price, stock: Math.floor(stock), kind },
  });
  revalidatePath("/admin");
  revalidatePath("/admin/urunler");
  revalidatePath("/");
  return { ok: true };
}

export async function updateProduct(
  productId: string,
  data: { name?: string; price?: number; stock?: number; kind?: "key" | "other" }
) {
  const session = await requireAdmin();
  if (!session) return { error: "Yetkisiz." };

  const payload: {
    name?: string;
    price?: number;
    stock?: number;
    kind?: "key" | "other";
  } = {};
  if (data.name !== undefined) payload.name = data.name.trim();
  if (data.price !== undefined) {
    if (data.price < 0) return { error: "Fiyat negatif olamaz." };
    payload.price = data.price;
  }
  if (data.stock !== undefined) {
    if (data.stock < 0) return { error: "Stok negatif olamaz." };
    payload.stock = Math.floor(data.stock);
  }
  if (data.kind !== undefined) payload.kind = data.kind;

  await prisma.product.update({
    where: { id: productId },
    data: payload,
  });
  revalidatePath("/admin");
  revalidatePath("/admin/urunler");
  revalidatePath("/");
  return { ok: true };
}

export async function deleteProduct(productId: string) {
  const session = await requireAdmin();
  if (!session) return { error: "Yetkisiz." };

  await prisma.product.delete({ where: { id: productId } });
  revalidatePath("/admin");
  revalidatePath("/admin/urunler");
  revalidatePath("/");
  return { ok: true };
}

export async function submitProductUpdate(formData: FormData): Promise<void> {
  const productId = String(formData.get("productId") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  const price = Number(formData.get("price"));
  const stock = Number(formData.get("stock"));
  const kind = normalizeProductKind(formData.get("kind"));
  if (!productId || !name) return;
  if (Number.isNaN(price) || Number.isNaN(stock)) return;
  await updateProduct(productId, {
    name,
    price,
    stock: Math.floor(stock),
    kind,
  });
}

export async function setUserBanFromForm(formData: FormData): Promise<void> {
  const userId = String(formData.get("userId") ?? "");
  const ban = String(formData.get("ban") ?? "") === "1";
  if (!userId) return;
  await setUserBan(userId, ban);
}

export async function submitBalanceAdjust(formData: FormData): Promise<void> {
  const userId = String(formData.get("userId") ?? "");
  const delta = Number(formData.get("delta"));
  if (!userId || Number.isNaN(delta)) return;
  await adjustUserBalance(userId, delta);
}

export async function deleteProductForm(formData: FormData): Promise<void> {
  const productId = String(formData.get("productId") ?? "");
  if (!productId) return;
  await deleteProduct(productId);
}
