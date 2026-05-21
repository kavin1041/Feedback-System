from pydantic import BaseModel
from datetime import datetime
from typing import Optional
from enum import Enum

class CategoryEnum(str, Enum):
    PRODUCT = "Product"
    FOOD = "Food"
    FLIGHT = "Flight"
    BOOK = "Book"
    OTHER = "Other"

class FeedbackBase(BaseModel):
    user_name: str
    message: str
    rating: int
    category: CategoryEnum
    
class FeedbackCreate(FeedbackBase):
    pass

class Feedback(FeedbackBase):
    id: int
    status: str
    created_at: datetime

    class Config:
        from_attributes = True

class FeedbackUpdate(BaseModel):
    status: str
