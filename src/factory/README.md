# Factory Pattern (creational design pattern)

Think of a **Factory** as a place where you order a product without worrying about how it’s made.

Example:

You walk into a pizza shop and say, *“Give me a Pepperoni Pizza.”*

- You don’t go into the kitchen.
- You don’t cut vegetables or bake dough.
- The pizza shop **(Factory)** takes your request, decides which ingredients to use, and hands you the right pizza.

or

The **Factory Pattern** is a **creational design pattern** that provides an interface for creating objects, but lets **subclasses decide** which class to instantiate.

Instead of using the `new` keyword directly all over your code, you call the factory method to get an object.

## **Why Use It?**

- You don’t want to hardcode object creation everywhere.
- You want a single place to control how objects are created.
- You need to decide the type of object at runtime based on input.

```jsx
// Product Interface
interface Vehicle {
  drive(): void;
}

// Concrete Products
class Car implements Vehicle {
  drive(): void {
    console.log("Driving a car...");
  }
}

class Bike implements Vehicle {
  drive(): void {
    console.log("Riding a bike...");
  }
}

class Truck implements Vehicle {
  drive(): void {
    console.log("Driving a truck...");
  }
}

// Factory
class VehicleFactory {
  static createVehicle(type: string): Vehicle {
    switch (type.toLowerCase()) {
      case "car":
        return new Car();
      case "bike":
        return new Bike();
      case "truck":
        return new Truck();
      default:
        throw new Error("Unknown vehicle type");
    }
  }
}

// Usage
const myCar = VehicleFactory.createVehicle("car");
myCar.drive(); // Driving a car...

const myBike = VehicleFactory.createVehicle("bike");
myBike.drive(); // Riding a bike...
```

**Difference b/w strategy and factory Pattern**

| Aspect | Strategy Pattern | Factory Pattern |
| --- | --- | --- |
| **Goal** | Change an algorithm/behavior dynamically | Create the right object without exposing creation logic |
| **When Used** | You already have an object, but want to swap how it works | You don’t have the object yet, need to decide which one to make |
| **Main Player** | Context + Strategy interface + Concrete Strategies | Factory method/class + Concrete products |
| **Focus** | How the object **does** something | Which object you **get** |
| **Runtime Change** | Yes, can switch strategies at runtime | Not typically — object type decided at creation |
| **Design Pattern Type** | Behavioral | Creational |

💡 **Memory Trick**:

- **Strategy** = *Change the "plan"*
- **Factory** = *Choose the "tool"*

**QnA**

### **1️⃣ What is the Factory Design Pattern?**

**Answer:**

A **creational design pattern** that provides an interface or method for creating objects, allowing subclasses or the factory method to decide which class to instantiate. It hides the creation logic from the client.

---

### **2️⃣ Why do we use the Factory Pattern?**

**Answer:**

- To avoid tightly coupling the client code with specific classes.
- To centralize object creation logic in one place.
- To make it easier to add new object types without changing existing code.

---

### **3️⃣ When should you use Factory Pattern?**

**Answer:**

- When the exact type of object to create is decided at runtime.
- When you have multiple subclasses of a common interface/abstract class.
- When creating objects involves complex logic or configuration.

---

### **4️⃣ Give a simple real-world example of Factory Pattern.**

**Answer:**

A **pizza store**: You order a "Veg Pizza" or "Cheese Pizza", and the **PizzaFactory** decides which object to create based on your order.

---

### **5️⃣ How does Factory Pattern differ from directly creating objects with `new`?**

**Answer:**

- With `new`, the client must know the exact class name and constructor details.
- With a Factory, the client just calls a method like `createPizza("veg")` and doesn't care about the actual class or its creation details.

---

### **6️⃣ What are the main types of Factory Patterns?**

**Answer:**

- **Simple Factory** (not a GoF pattern, but widely used) – One method returns different objects based on input.
- **Factory Method** – Uses inheritance; subclasses decide which object to create.
- **Abstract Factory** – Creates families of related objects without specifying concrete classes.

---

### **7️⃣ Can Factory Pattern work with interfaces?**

**Answer:**

Yes. The Factory usually returns an **interface** or **abstract class type**, so the client only knows about the abstraction, not the implementation.