import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

// 메모 수정
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSession();

    if (!session) {
      return NextResponse.json(
        { error: "인증되지 않았습니다." },
        { status: 401 }
      );
    }

    const { id } = await params;
    const { title, content } = await request.json();

    // 유효성 검사
    if (!title || !content) {
      return NextResponse.json(
        { error: "제목과 내용을 입력해주세요." },
        { status: 400 }
      );
    }

    // 메모 소유권 확인
    const existingMemo = await prisma.memo.findUnique({
      where: { id },
    });

    if (!existingMemo) {
      return NextResponse.json(
        { error: "메모를 찾을 수 없습니다." },
        { status: 404 }
      );
    }

    if (existingMemo.userId !== session.userId) {
      return NextResponse.json(
        { error: "권한이 없습니다." },
        { status: 403 }
      );
    }

    // 메모 수정
    const memo = await prisma.memo.update({
      where: { id },
      data: {
        title,
        content,
      },
    });

    return NextResponse.json({ memo });
  } catch (error) {
    console.error("Update memo error:", error);
    return NextResponse.json(
      { error: "메모 수정 중 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}

// 메모 삭제
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSession();

    if (!session) {
      return NextResponse.json(
        { error: "인증되지 않았습니다." },
        { status: 401 }
      );
    }

    const { id } = await params;

    // 메모 소유권 확인
    const existingMemo = await prisma.memo.findUnique({
      where: { id },
    });

    if (!existingMemo) {
      return NextResponse.json(
        { error: "메모를 찾을 수 없습니다." },
        { status: 404 }
      );
    }

    if (existingMemo.userId !== session.userId) {
      return NextResponse.json(
        { error: "권한이 없습니다." },
        { status: 403 }
      );
    }

    // 메모 삭제
    await prisma.memo.delete({
      where: { id },
    });

    return NextResponse.json({ message: "메모가 삭제되었습니다." });
  } catch (error) {
    console.error("Delete memo error:", error);
    return NextResponse.json(
      { error: "메모 삭제 중 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}

