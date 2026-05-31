from fastapi import FastAPI

from fastapi.middleware.cors import (
    CORSMiddleware
)

from fastapi.staticfiles import (
    StaticFiles
)

from app.routes.auth_routes import (
    router as auth_router
)

from app.routes.profile_routes import (
    router as profile_router
)

from app.routes.ai_routes import (
    router as ai_router
)

from app.routes.detection_routes import (
    router as detection_router
)

from app.routes.conversation_routes import (
    router as conversation_router
)

from app.routes.analytics_routes import (
    router as analytics_router
)

from app.routes.activity_routes import (
    router as activity_router
)   

from app.routes.session_routes import (
    router as session_router
)

from app.routes.history_routes import (
router as history_router
)

from app.routes.report_routes import (
    router as report_router
)

app = FastAPI()


# =========================
# CORS
# =========================

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# =========================
# STATIC FILES
# =========================

app.mount(
    "/uploads",
    StaticFiles(
        directory="uploads"
    ),
    name="uploads"
)


# =========================
# ROUTES
# =========================

app.include_router(
    auth_router,
    prefix="/api/auth",
    tags=["Authentication"]
)

app.include_router(
    profile_router,
    prefix="/api/profile",
    tags=["Profile"]
)

app.include_router(
    ai_router,
    prefix="/api/ai",
    tags=["AI"]
)

app.include_router(
    detection_router,
    prefix="/api",
    tags=["Detection"]
)

app.include_router(
    conversation_router,
    prefix="/api/conversations",
    tags=["Conversations"]
)

app.include_router(
    analytics_router,
    prefix="/api/analytics",
    tags=["Analytics"]
)

app.include_router(
    activity_router,
    prefix="/api/activity",
    tags=["Activity"]
)


# =========================
# HOME
# =========================

@app.get("/")
async def home():

    return {
        "message":
            "HarborIQ Backend Running"
    }

app.include_router(
    session_router,
    prefix="/api/session",
    tags=["Session"]
)

app.include_router(
history_router,
prefix="/api/history",
tags=["History"]
)

app.include_router(
    report_router,
    prefix="/api/reports",
    tags=["Reports"]
)