from django.db import models
from django.utils import timezone


class Customer(models.Model):
    PLAN_CHOICES = [
        ("Daily Milk", "Daily Milk"),
        ("Family Plan", "Family Plan"),
        ("Weekly Plan", "Weekly Plan"),
        ("Custom Plan", "Custom Plan"),
    ]
    STATUS_CHOICES = [
        ("Active", "Active"),
        ("Pending", "Pending"),
    ]

    name = models.CharField(max_length=100)
    phone = models.CharField(max_length=20)
    address = models.CharField(max_length=255)
    plan = models.CharField(max_length=30, choices=PLAN_CHOICES, default="Daily Milk")
    status = models.CharField(max_length=10, choices=STATUS_CHOICES, default="Active")

    def __str__(self):
        return self.name


class Vendor(models.Model):
    name = models.CharField(max_length=100)
    phone = models.CharField(max_length=20)
    village = models.CharField(max_length=100)
    supply = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    status = models.CharField(max_length=20, default="Active")

    def __str__(self):
        return self.name


class FarmManager(models.Model):
    name = models.CharField(max_length=100)
    phone = models.CharField(max_length=20)
    role = models.CharField(max_length=60)
    area = models.CharField(max_length=100)
    status = models.CharField(max_length=20, default="Active")

    def __str__(self):
        return self.name


class MilkCollection(models.Model):
    SHIFT_CHOICES = [
        ("Morning", "Morning"),
        ("Evening", "Evening"),
    ]

    vendor = models.CharField(max_length=100)
    shift = models.CharField(max_length=10, choices=SHIFT_CHOICES, default="Morning")
    litres = models.DecimalField(max_digits=10, decimal_places=2)
    fat = models.DecimalField(max_digits=5, decimal_places=2)
    snf = models.DecimalField(max_digits=5, decimal_places=2)
    rate = models.DecimalField(max_digits=10, decimal_places=2)
    total = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    collected_at = models.DateTimeField(default=timezone.now)

    def save(self, *args, **kwargs):
        self.total = self.litres * self.rate
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.vendor} - {self.litres} L"


class Product(models.Model):
    name = models.CharField(max_length=100)
    category = models.CharField(max_length=60, blank=True)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    unit = models.CharField(max_length=30, default="piece")
    stock = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    low_stock_limit = models.DecimalField(max_digits=10, decimal_places=2, default=5)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return self.name


class Sale(models.Model):
    product_name = models.CharField(max_length=100)
    quantity = models.DecimalField(max_digits=10, decimal_places=2)
    unit_price = models.DecimalField(max_digits=10, decimal_places=2)
    total = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    customer_name = models.CharField(max_length=100, blank=True)
    sold_at = models.DateTimeField(default=timezone.now)

    def save(self, *args, **kwargs):
        self.total = self.quantity * self.unit_price
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.product_name} - ₹{self.total}"


class FinanceTransaction(models.Model):
    TYPE_CHOICES = [
        ("Income", "Income"),
        ("Expense", "Expense"),
    ]

    title = models.CharField(max_length=150)
    transaction_type = models.CharField(max_length=10, choices=TYPE_CHOICES)
    amount = models.DecimalField(max_digits=12, decimal_places=2)
    category = models.CharField(max_length=80, blank=True)
    created_at = models.DateTimeField(default=timezone.now)

    def __str__(self):
        return f"{self.title} - ₹{self.amount}"


class Subscription(models.Model):
    name = models.CharField(max_length=100)
    phone = models.CharField(max_length=20)
    address = models.CharField(max_length=255, blank=True)
    plan = models.CharField(max_length=60)
    quantity = models.DecimalField(max_digits=8, decimal_places=2, default=1)
    price = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    status = models.CharField(max_length=20, default="Pending")
    created_at = models.DateTimeField(default=timezone.now)

    def __str__(self):
        return f"{self.name} - {self.plan}"


class ContactMessage(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    phone = models.CharField(max_length=20)
    subject = models.CharField(max_length=150)
    message = models.TextField()
    created_at = models.DateTimeField(default=timezone.now)

    def __str__(self):
        return f"{self.subject} - {self.name}"


class FarmSettings(models.Model):
    farm_name = models.CharField(max_length=100, default="Milky Farm")
    phone = models.CharField(max_length=20, blank=True)
    email = models.EmailField(blank=True)
    address = models.CharField(max_length=255, blank=True)
    milk_rate = models.DecimalField(max_digits=10, decimal_places=2, default=60)
    shift = models.CharField(max_length=10, default="Morning")
    currency = models.CharField(max_length=10, default="INR")

    def __str__(self):
        return self.farm_name