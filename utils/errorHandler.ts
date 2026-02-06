import { authOptions } from "@/configs/nextAuth";
import { Roles } from "@/consts/roles";
import {
  AppError,
  ForbiddenError,
  UnauthorizedError,
} from "@/errors/customErrors";
import { getServerSession, Session } from "next-auth";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

type AppRouteHandler = (
  req: NextRequest,
  session?: Session,
) => Promise<Response>;

export function apiHandler(
  handler: AppRouteHandler,
  isAuthenticated = true,
  role: Roles | Roles[] = Roles.USER,
): AppRouteHandler {
  return async (req: NextRequest, session?: Session): Promise<Response> => {
    try {
      let session: Session | undefined | null = undefined;

      if (isAuthenticated) {
        session = await getServerSession(authOptions);

        if (!session || !session.user) {
          throw new UnauthorizedError("user is not authenticated");
        }

        const allowedRoles = Array.isArray(role) ? role : [role];

        if (
          !allowedRoles.includes(session.user.role) &&
          session.user.role !== Roles.SUPER_ADMIN
        ) {
          throw new ForbiddenError("user does not have the required role");
        }
      }

      return await handler(req, session);
    } catch (error: any) {
      if (error instanceof AppError) {
        return NextResponse.json(
          { error: error.message, details: error.details },
          { status: error.statusCode },
        );
      }

      console.error("Unexpected error:", error);
      return NextResponse.json(
        { error: "Internal Server Error" },
        { status: 500 },
      );
    }
  };
}
