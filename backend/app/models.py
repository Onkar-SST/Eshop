from sqlalchemy import Boolean

from sqlalchemy import (
    Column,
    Integer,
    String,
    Float,
    Text,
    JSON,
    ForeignKey,
    DateTime,
    func
)

from sqlalchemy.orm import relationship

from app.database import Base


# Omkar's Product Model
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


# Sanjana's Order Model
class Order(Base):
    __tablename__ = "orders"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    order_number = Column(String(50), unique=True, nullable=False)
    customer_name = Column(String(150), nullable=False)
    phone = Column(String(15), nullable=False)
    email = Column(String(150), nullable=False)
    delivery_address = Column(Text, nullable=False)
    subtotal = Column(Float, nullable=False)
    delivery_charge = Column(Float, nullable=False)
    total_amount = Column(Float, nullable=False)
    status = Column(String(50), default="Placed")
    order_date = Column(DateTime, server_default=func.now())

    items = relationship(
        "OrderItem",
        cascade="all, delete-orphan"
    )


# Sanjana's Order Item Model
class OrderItem(Base):
    __tablename__ = "order_items"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    order_id = Column(Integer, ForeignKey("orders.id"), nullable=False)
    product_id = Column(Integer, ForeignKey("products.id"), nullable=False)
    product_name = Column(String(150), nullable=False)
    price = Column(Float, nullable=False)
    quantity = Column(Integer, nullable=False)
    line_total = Column(Float, nullable=False)


# Customer and Admin User Model
class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    name = Column(String(150), nullable=False)
    email = Column(String(150), unique=True, nullable=False, index=True)
    phone = Column(String(15), nullable=False)
    password = Column(String(255), nullable=False)
    role = Column(String(20), nullable=False, default="customer")
    is_active = Column(Boolean, default=True)