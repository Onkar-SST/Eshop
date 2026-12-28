
from sqlalchemy import Column, Integer, String, Float, Text, JSON

from app.database import Base


class Product(Base):

    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)

    name = Column(String(150), nullable=False)

    category = Column(String(100), nullable=False)

    price = Column(Float, nullable=False)

    stock = Column(Integer, default=0)

    rating = Column(Float, default=0)

    reviews = Column(Integer, default=0)

    description = Column(Text)

    specifications = Column(JSON)

    discount = Column(Float, default=0)

    image = Column(String(500))
