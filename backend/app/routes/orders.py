
from uuid import uuid4

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import Product, Order, OrderItem
from app.schemas import OrderCreate, OrderResponse

router = APIRouter(prefix="/api", tags=["Orders"])

# Temporary delivery charge. Confirm the final amount with the team.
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


@router.post("/orders", response_model=OrderResponse, status_code=201)
def place_order(order_data: OrderCreate, db: Session = Depends(get_db)):

    try:
        # Combine duplicate product IDs into one quantity.
        quantities = {}

        for item in order_data.items:
            quantities[item.product_id] = (
                quantities.get(item.product_id, 0) + item.quantity
            )

        subtotal = 0.0
        order_items = []

        # Get current product prices and validate stock.
        for product_id, quantity in quantities.items():

            product = (
                db.query(Product)
                .filter(Product.id == product_id)
                .with_for_update()
                .first()
            )

            if not product:
                raise HTTPException(
                    status_code=404,
                    detail=f"Product {product_id} not found"
                )

            if product.stock < quantity:
                raise HTTPException(
                    status_code=400,
                    detail=f"Insufficient stock for {product.name}"
                )

            # Calculate discounted price using Omkar's pricing rule.
            original_price = float(product.price)
            discount_percentage = float(product.discount or 0)

            price = original_price - (
                original_price * discount_percentage / 100
            )

            price = round(price, 2)

            line_total = round(price * quantity, 2)
            subtotal += line_total

            order_items.append({
                "product": product,
                "quantity": quantity,
                "price": price,
                "line_total": line_total,
            })

        subtotal = round(subtotal, 2)

        delivery_charge = DELIVERY_CHARGE
        total_amount = round(subtotal + delivery_charge, 2)

        # Create the order.
        order = Order(
            order_number=f"ORD-{uuid4().hex[:10].upper()}",
            customer_name=order_data.customer_name,
            phone=order_data.phone,
            email=order_data.email,
            delivery_address=order_data.delivery_address,
            subtotal=subtotal,
            delivery_charge=delivery_charge,
            total_amount=total_amount,
            status="Placed",
        )

        db.add(order)
        db.flush()

        # Save order items and update stock.
        for item in order_items:

            product = item["product"]
            quantity = item["quantity"]

            db.add(OrderItem(
                order_id=order.id,
                product_id=product.id,
                product_name=product.name,
                price=item["price"],
                quantity=quantity,
                line_total=item["line_total"],
            ))

            product.stock -= quantity

        db.commit()
        db.refresh(order)

        return format_order(order)

    except Exception:
        db.rollback()
        raise


@router.get("/orders", response_model=list[OrderResponse])
def get_orders(email: str, db: Session = Depends(get_db)):

    orders = (
        db.query(Order)
        .filter(Order.email == email)
        .order_by(Order.order_date.desc())
        .all()
    )

    return [format_order(order) for order in orders]


@router.get("/orders/{order_id}", response_model=OrderResponse)
def get_order(order_id: int, db: Session = Depends(get_db)):

    order = db.query(Order).filter(Order.id == order_id).first()

    if not order:
        raise HTTPException(
            status_code=404,
            detail="Order not found"
        )

    return format_order(order)
