from fastapi import FastAPI
from app.database import engine, Base, get_db

# models
from app.models.users import *  # noqa: F401
from app.models.notes import *  # noqa: F401
from app.models.interactions import *  # noqa: F401
from app.models.contacts import *  # noqa: F401

# routers
from app.routes.stats_routes import stats_router
from app.routes.user_routes import user_router
from app.routes.seed_routes import seed_router
from app.routes.auth_routes import auth_router
from app.routes.contact_routes import contact_router
from app.routes.pipeline_routes import pipeline_router

app = FastAPI()

# CORS (required for frontend access)
from fastapi.middleware.cors import CORSMiddleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# create tables
Base.metadata.create_all(bind=engine)

# include routers
app.include_router(stats_router)
app.include_router(user_router)
app.include_router(seed_router)
app.include_router(auth_router)
app.include_router(contact_router)
app.include_router(pipeline_router)

# Health endpoint (required for deployment health checks)
@app.get("/health")
def health():
    return {"status": "ok"}
