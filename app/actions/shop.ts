"use server";

import { revalidatePath } from "next/cache";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function purchaseProduct(productId: string, quantity: number) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return { error: "Giriş yapmanız gerekir." };
  if (session.user.isBanned) return { error: "Hesabınız engellenmiş." };

  const q = Math.max(1, Math.floor(quantity));

  try {
    await prisma.$transaction(async (tx) => {
      const user = await tx.user.findUnique({ where: { id: session.user.id } });
      const product = await tx.product.findUnique({ where: { id: productId } });
      if (!user || !product) throw new Error("NOT_FOUND");
      if (product.stock < q) throw new Error("STOCK");
      const total = product.price * q;
      if (user.balance < total) throw new Error("BALANCE");

      await tx.user.update({
        where: { id: user.id },
        data: { balance: { decrement: total } },
      });
      await tx.product.update({
        where: { id: product.id },
        data: { stock: { decrement: q } },
      });
      await tx.order.create({
        data: {
          userId: user.id,
          productId: product.id,
          amount: q,
        },
      });
      await tx.transaction.create({
        data: {
          userId: user.id,
          type: "PURCHASE",
          amount: total,
          note: `${product.name} x${q}`,
        },
      });
    });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "";
    if (msg === "NOT_FOUND")
      return { error: "Ürün veya kullanıcı bulunamadı." };
    if (msg === "STOCK") return { error: "Yetersiz stok." };
    if (msg === "BALANCE") return { error: "Yetersiz bakiye." };
    return { error: "İşlem başarısız." };
  }

  revalidatePath("/");
  revalidatePath("/profil");
  return { ok: true };
}

export async function mockBalanceLoad(amount: number) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return { error: "Giriş yapmanız gerekir." };
  if (session.user.isBanned) return { error: "Hesabınız engellenmiş." };

  const a = Math.round(amount * 100) / 100;
  if (a <= 0 || a > 100_000) return { error: "Geçersiz tutar." };

  await prisma.$transaction(async (tx) => {
    await tx.user.update({
      where: { id: session.user.id },
      data: { balance: { increment: a } },
    });
    await tx.transaction.create({
      data: {
        userId: session.user.id,
        type: "BALANCE_LOAD",
        amount: a,
        note: "Test bakiye yükleme (mock)",
      },
    });
  });

  revalidatePath("/profil");
  revalidatePath("/");
  return { ok: true };
}
