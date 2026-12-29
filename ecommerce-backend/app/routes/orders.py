
from uuid import uuid4

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import Product, Order, OrderItem
from app.schemas import OrderCreate

router = APIRouter(prefix="/api", tags=["Orders"])

DELIVERY_CHARGE = 50.0


def format_order(order):
    return {
        "id": order.id,
        "order_number": order.order_number,
        "customer_name": order.customer_name,
        "phone": order.phone,
        "email": order.email,
        "delivery_address": order.delivery_address,
        "subtotal": order.subtotal,
        "delivery_charge": order.delivery_charge,
        "total_amount": order.total_amount,
        "status": order.status,
        "order_date": order.order_date,
        "items": [
            {
                "product_id": item.product_id,
                "product_name": item.product_name,
                "price": item.price,
                "quantity": item.quantity,
                "line_total": item.line_total,
            }
            for item in order.items
        ],
    }


@router.post("/orders")
def place_order(order_data: OrderCreate, db: Session = Depends(get_db)):
    try:
        # Combine duplicate product IDs
        quantities = {}
        for item in order_data.items:
            if item.quantity <= 0:
                raise HTTPException(400, "Quantity must be greater than zero")
            quantities[item.product_id] = (
                quantities.get(item.product_id, 0) + item.quantity
            )

        if not quantities:
            raise HTTPException(400, "Order must contain at least one item")

        subtotal = 0.0
        order_items = []

        # Check products and stock
        for product_id, quantity in quantities.items():
            product = (
                db.query(Product)
                .filter(Product.id == product_id)
                .with_for_update()
                .first()
            )

            if not product:
                raise HTTPException(404, f"Product {product_id} not found")

            if product.stock < quantity:
                raise HTTPException(
                    400, f"Insufficient stock for {product.name}"
                )

            # Apply product discount
            price = product.price * (1 - (product.discount or 0) / 100)
            line_total = round(price * quantity, 2)
            subtotal += line_total

            order_items.append({
                "product": product,
                "quantity": quantity,
                "price": price,
                "line_total": line_total,
            })

        subtotal = round(subtotal, 2)
        total_amount = round(subtotal + DELIVERY_CHARGE, 2)

        # Create order
        new_order = Order(
            order_number=f"ORD-{uuid4().hex[:8].upper()}",
            customer_name=order_data.customer_name,
            phone=order_data.phone,
            email=order_data.email,
            delivery_address=order_data.delivery_address,
            subtotal=subtotal,
            delivery_charge=DELIVERY_CHARGE,
            total_amount=total_amount,
            status="Placed",
        )

        db.add(new_order)
        db.flush()

        # Save order items and reduce stock
        for item in order_items:
            product = item["product"]

            db.add(OrderItem(
                order_id=new_order.id,
                product_id=product.id,
                product_name=product.name,
                price=item["price"],
                quantity=item["quantity"],
                line_total=item["line_total"],
            ))

            product.stock -= item["quantity"]

        db.commit()
        db.refresh(new_order)

        return format_order(new_order)

    except Exception:
        db.rollback()
        raise


@router.get("/orders")
def get_my_orders(email: str, db: Session = Depends(get_db)):
    orders = (
        db.query(Order)
        .filter(Order.email == email)
        .order_by(Order.order_date.desc())
        .all()
    )

    return [format_order(order) for order in orders]


@router.get("/orders/{order_id}")
def get_order_by_id(order_id: int, db: Session = Depends(get_db)):
    order = db.query(Order).filter(Order.id == order_id).first()

    if not order:
        raise HTTPException(404, "Order not found")

    return format_order(order)
