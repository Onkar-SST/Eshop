
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from products import router as products_router
from routers.auth import router as auth_router

app = FastAPI(title="E-Commerce Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(products_router)


@app.get("/")
def home():
    return {"message": "E-Commerce Backend is running!"}


@app.get("/api/health")
def health():
    return {
        "status": "success",
        "message": "Backend connected successfully"
    }
