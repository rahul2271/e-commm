// import { NextRequest, NextResponse } from "next/server";
// import { prisma } from "@/lib/db";

// export async function GET(
//   request: NextRequest,
//   { params }: { params: { id: string } }
// ) {
//   try {
//     const product = await prisma.product.findUnique({
//       where: { id: params.id },
//       include: {
//         reviews: {
//           include: {
//             user: {
//               select: { id: true, name: true },
//             },
//           },
//           take: 10,
//           orderBy: { createdAt: "desc" },
//         },
//         affiliateLinks: {
//           where: { isActive: true },
//           select: { id: true, trackingCode: true },
//         },
//       },
//     });

//     if (!product) {
//       return NextResponse.json(
//         { error: "Product not found" },
//         { status: 404 }
//       );
//     }

//     return NextResponse.json(product);
//   } catch (error) {
//     console.error("Error fetching product:", error);
//     return NextResponse.json(
//       { error: "Failed to fetch product" },
//       { status: 500 }
//     );
//   }
// }



import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> } 
) {
  try {
    const resolvedParams = await params; 
    const productId = resolvedParams.id;

    const product = await prisma.product.findUnique({
      where: { id: productId }, 
      include: {
        reviews: {
          include: {
            user: {
              select: { id: true, name: true },
            },
          },
          take: 10,
          orderBy: { createdAt: "desc" },
        },
        affiliateLinks: {
          // REMOVED the invalid where: { isActive: true } filter
          select: { id: true, trackingCode: true },
        },
      },
    });

    if (!product) {
      return NextResponse.json(
        { error: "Product not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(product);
  } catch (error) {
    console.error("Error fetching product:", error);
    return NextResponse.json(
      { error: "Failed to fetch product" },
      { status: 500 }
    );
  }
}