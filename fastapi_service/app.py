from typing import Optional

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

app = FastAPI(title="Interactive UI Report FastAPI Service")


class Item(BaseModel):
    id: int
    name: str
    description: Optional[str] = None
    price: float
    available: bool = True


fake_db = {
    1: Item(id=1, name="Report Template", description="A sample report template", price=0.0),
    2: Item(id=2, name="Analytics Package", description="Fast API analytics payload", price=19.99),
}


@app.get("/", summary="Health check")
def read_root():
    return {"message": "FastAPI service is running"}


@app.get("/health", summary="Service health")
def health_check():
    return {"status": "ok", "service": "fastapi"}


@app.get("/items/{item_id}", response_model=Item, summary="Get item by ID")
def read_item(item_id: int):
    item = fake_db.get(item_id)
    if item is None:
        raise HTTPException(status_code=404, detail="Item not found")
    return item


@app.post("/items", response_model=Item, status_code=201, summary="Create a new item")
def create_item(item: Item):
    if item.id in fake_db:
        raise HTTPException(status_code=400, detail="Item already exists")
    fake_db[item.id] = item
    return item


@app.get("/items", response_model=list[Item], summary="List all items")
def list_items():
    return list(fake_db.values())
