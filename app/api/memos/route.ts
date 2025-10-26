import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

// 메모 목록 조회
export async function GET() {
  try {
    const session = await getSession();

    if (!session) {
      return NextResponse.json(
        { error: "인증되지 않았습니다." },
        { status: 401 }
      );
    }

    const memos = await prisma.memo.findMany({
      where: { userId: session.userId },
      orderBy: { updatedAt: "desc" },
    });

    return NextResponse.json({ memos });
  } catch (error) {
    console.error("Get memos error:", error);
    return NextResponse.json(
      { error: "메모를 가져오는 중 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}

// 메모 생성
export async function POST(request: NextRequest) {
  try {
    const session = await getSession();

    if (!session) {
      return NextResponse.json(
        { error: "인증되지 않았습니다." },
        { status: 401 }
      );
    }

    const { title, content } = await request.json();

    // 유효성 검사
    if (!title || !content) {
      return NextResponse.json(
        { error: "제목과 내용을 입력해주세요." },
        { status: 400 }
      );
    }

    const memo = await prisma.memo.create({
      data: {
        title,
        content,
        userId: session.userId,
      },
    });

    return NextResponse.json({ memo }, { status: 201 });
  } catch (error) {
    console.error("Create memo error:", error);
    return NextResponse.json(
      { error: "메모 생성 중 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}

