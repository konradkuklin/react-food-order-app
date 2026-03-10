# React Food Order App

This is a **practice project** designed to master essential React concepts and patterns through hands-on implementation. The application is a functional food ordering system that demonstrates real-world usage of modern React hooks and state management techniques.

## 🎯 Project Purpose

This project helps you practice and understand the following React concepts:

- **useState** - Managing component state
- **useCallback** - Optimizing function references
- **Context API** - Global state management
- **Custom Hooks** - Reusable logic encapsulation
- **Teleportation (createPortal)** - Rendering components outside the DOM hierarchy
- **useReducer** - Complex state management
- **Form Handling** - Working with React forms and FormData

---

## 📚 Concepts Explained with Examples

### 1. **useState** - Managing Component State

**What it is:** `useState` lets you add state to functional components. It returns the current state value and a function to update it.

**When to use:** When you need to store and update component-specific data like user input, UI toggles, or component-specific flags.

**Example from the project:**

```jsx
// src/store/UserProgressContext.jsx
import { createContext, useState } from "react";

export function UserProgressContextProvider({ children }) {
    const [userProgress, setUserProgress] = useState(""); // State: "" | "cart" | "checkout"

    function showCart() {
        setUserProgress("cart"); // Update state
    }

    function hideCart() {
        setUserProgress(""); // Reset state
    }

    return (
        <UserProgressContext.Provider
            value={{ progress: userProgress, showCart, hideCart }}
        >
            {children}
        </UserProgressContext.Provider>
    );
}
```

Here, `useState("")` tracks whether the user is viewing the cart or checkout, and we update it with `setUserProgress()`.

---

### 2. **useCallback** - Optimizing Function References

**What it is:** `useCallback` memoizes a function so it maintains the same reference across renders, preventing unnecessary re-renders of child components that depend on that function.

**When to use:** When passing functions as props to child components, or when a function is a dependency in other hooks like `useEffect`.

**Example from the project:**

```jsx
// src/hooks/useHttp.js
import { useCallback, useEffect, useState } from "react";

export default function useHttp(url, config, initialData) {
    const [data, setData] = useState(initialData);
    const [error, setError] = useState();
    const [isLoading, setIsLoading] = useState(false);

    // useCallback ensures this function reference stays the same
    // unless 'url' or 'config' changes
    const sendRequest = useCallback(
        async function sendRequest(payload) {
            setIsLoading(true);
            try {
                const response = await sendHttpRequest(url, {
                    ...config,
                    body: payload,
                });
                setData(response);
            } catch (e) {
                setError(e.message);
            }
            setIsLoading(false);
        },
        [url, config], // Dependencies
    );

    return { data, isLoading, error, sendRequest };
}
```

Without `useCallback`, the `sendRequest` function would be recreated on every render, potentially causing unnecessary effect runs.

---

### 3. **Context API** - Global State Management

**What it is:** Context API allows you to pass data through the component tree without having to pass props down manually at every level (avoiding "prop drilling").

**When to use:** When you need to share state across many components at different nesting levels.

**Example from the project:**

```jsx
// src/store/CartContext.jsx
import { createContext, useReducer } from "react";

const CartContext = createContext({
    items: [],
    addItem: (item) => {},
    removeItem: (id) => {},
    clearCart: () => {},
});

export function CartContextProvider({ children }) {
    const [cart, dispatchCartAction] = useReducer(cartReducer, { items: [] });

    function addItem(item) {
        dispatchCartAction({ type: "ADD_ITEM", item: item });
    }

    function removeItem(id) {
        dispatchCartAction({ type: "REMOVE_ITEM", id: id });
    }

    return (
        <CartContext.Provider
            value={{ items: cart.items, addItem, removeItem }}
        >
            {children}
        </CartContext.Provider>
    );
}
```

In [App.jsx](App.jsx), both `CartContextProvider` and `UserProgressContextProvider` wrap the entire app, making their values accessible to all child components without prop drilling.

---

### 4. **Custom Hooks** - Reusable Logic Encapsulation

**What it is:** Custom hooks are JavaScript functions that use React hooks internally and encapsulate reusable logic that can be shared across components.

**When to use:** When you have logic that multiple components need, or to organize complex hook logic into a separate, testable unit.

**Example from the project:**

```jsx
// src/hooks/useHttp.js - A custom hook for handling HTTP requests
export default function useHttp(url, config, initialData) {
    const [data, setData] = useState(initialData);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState();

    const sendRequest = useCallback(
        async function sendRequest(payload) {
            setIsLoading(true);
            try {
                const resData = await sendHttpRequest(url, {
                    ...config,
                    body: payload,
                });
                setData(resData);
            } catch (e) {
                setError(e.message);
            }
            setIsLoading(false);
        },
        [url, config],
    );

    useEffect(() => {
        if ((config && config.method === "GET") || !config.method || !config) {
            sendRequest();
        }
    }, [sendRequest, config]);

    return { data, isLoading, error, sendRequest, clearData };
}
```

**Usage in components:**

```jsx
// src/components/Checkout.jsx
const { data, isLoading, error, sendRequest, clearData } = useHttp(
    "http://localhost:3000/orders",
    { method: "POST", headers: { "Content-Type": "application/json" } },
);
```

This hook encapsulates all HTTP request logic, making it reusable across any component that needs to fetch or send data.

---

### 5. **Teleportation (createPortal)** - Rendering Outside DOM Hierarchy

**What it is:** `createPortal` lets you render a component to a different part of the DOM tree instead of its parent's location. Commonly used for modals, dropdowns, and tooltips.

**When to use:** When you need a component (like a modal) to visually appear outside its logical parent, especially to avoid CSS stacking context issues.

**Example from the project:**

```jsx
// src/components/Modal.jsx
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

export default function Modal({ children, open, className = "", onClose }) {
    const dialog = useRef();

    useEffect(() => {
        const modal = dialog.current;
        if (open) {
            modal.showModal();
        }
        return () => modal.close();
    }, [open]);

    // Renders the dialog to the 'modal' div in HTML, not to its parent
    return createPortal(
        <dialog ref={dialog} className={`modal ${className}`} onClose={onClose}>
            {children}
        </dialog>,
        document.getElementById("modal"), // Portal target
    );
}
```

In [index.html](index.html), there's a `<div id="modal"></div>` where all modals are rendered, regardless of where `<Modal>` is used in the component tree.

---

### 6. **useReducer** - Complex State Management

**What it is:** `useReducer` is an alternative to `useState` for managing complex state with multiple related values. It takes a reducer function and initial state, and returns the current state and a dispatch function.

**When to use:** When you have multiple related state values, complex state transitions, or when next state depends on previous state.

**Example from the project:**

```jsx
// src/store/CartContext.jsx
function cartReducer(state, action) {
    if (action.type === "ADD_ITEM") {
        const existingCartItemIndex = state.items.findIndex(
            (item) => item.id === action.item.id,
        );

        const updatedItems = [...state.items];
        if (existingCartItemIndex > -1) {
            // Item exists, increase quantity
            const existingItem = state.items[existingCartItemIndex];
            updatedItems[existingCartItemIndex] = {
                ...existingItem,
                quantity: existingItem.quantity + 1,
            };
        } else {
            // New item, add it
            updatedItems.push({ ...action.item, quantity: 1 });
        }
        return { ...state, items: updatedItems };
    }

    if (action.type === "REMOVE_ITEM") {
        // Handle remove item logic...
    }

    if (action.type === "CLEAR_CART") {
        return { ...state, items: [] };
    }

    return state;
}

export function CartContextProvider({ children }) {
    const [cart, dispatchCartAction] = useReducer(cartReducer, { items: [] });

    function addItem(item) {
        dispatchCartAction({ type: "ADD_ITEM", item: item });
    }

    // When called, dispatch sends action to reducer...
}
```

The reducer function handles all cart state transitions (add, remove, clear items) in one place, making the logic predictable and testable.

---

### 7. **Form Handling with useState** - Managing Form Data

**What it is:** Using `useState` and form events to collect and manage user input from form fields.

**When to use:** When building forms, you use `useState` to track input values and handle form submissions.

**Example from the project:**

```jsx
// src/components/Checkout.jsx
export default function Checkout() {
    const cartCtx = useContext(CartContext);
    const userProgressCtx = useContext(UserProgressContext);

    const { data, isLoading, error, sendRequest, clearData } = useHttp(
        "http://localhost:3000/orders",
        { method: "POST", headers: { "Content-Type": "application/json" } },
    );

    function handleSubmit(e) {
        e.preventDefault();

        // FormData automatically collects all form input values
        const fd = new FormData(e.target);
        const customerData = Object.fromEntries(fd.entries());
        // Results in: { name: "John", email: "john@example.com", ... }

        sendRequest(
            JSON.stringify({
                order: {
                    items: cartCtx.items,
                    customer: customerData,
                },
            }),
        );
    }

    return (
        <Modal open={userProgressCtx.progress === "checkout"}>
            <form onSubmit={handleSubmit}>
                <Input label="Full Name" type="text" id="name" />
                <Input label="Email address" type="email" id="email" />
                <Input label="Street" type="text" id="street" />
                {/* More inputs... */}
                <button type="submit">Submit the order</button>
            </form>
        </Modal>
    );
}
```

The form uses `FormData` to automatically collect all input values without explicitly managing each field with `useState`. This is cleaner for larger forms.

---

## 🚀 How These Concepts Work Together

This app demonstrates how React concepts integrate:

1. **useReducer** manages complex cart state in `CartContext`
2. **Context API** provides cart data to all components without prop drilling
3. **useState** tracks user navigation progress (cart vs checkout)
4. **Custom hook `useHttp`** uses `useCallback` and `useEffect` to handle API calls
5. **Form handling** collects checkout data and submits it via the custom hook
6. **createPortal** renders checkout and cart modals outside the main DOM hierarchy

---

## 🛠️ Getting Started

### Prerequisites

- Node.js and npm installed

### Installation

1. **Install dependencies:**

```bash
npm install
cd backend && npm install && cd ..
```

2. **Start the backend server:**

```bash
cd backend
node app.js
```

The backend will run on `http://localhost:3000`

3. **Start the frontend development server:**

```bash
npm run dev
```

The app will open at `http://localhost:5173` (or another port if 5173 is busy).

---

## 📁 Project Structure

```
src/
  ├── components/
  │   ├── Cart.jsx             # Cart display component
  │   ├── Checkout.jsx         # Form handling + useHttp hook
  │   ├── Modal.jsx            # createPortal example
  │   └── ...
  ├── hooks/
  │   └── useHttp.js           # Custom hook for HTTP requests
  ├── store/
  │   ├── CartContext.jsx      # useReducer + Context API
  │   └── UserProgressContext.jsx # useState + Context API
  └── App.jsx                  # Context providers setup
```

---

## 💡 Key Takeaways

- **useState** is perfect for simple, isolated state
- **useReducer** shines with complex, interdependent state changes
- **Context API** prevents prop drilling for global state
- **Custom hooks** encapsulate and reuse complex logic
- **useCallback** prevents unnecessary re-renders and function recreations
- **createPortal** solves DOM hierarchy issues (especially for modals)
- **Form handling** can be simplified with FormData instead of individual state for each field

---

## 📝 Notes

This is a learning project. The focus is on understanding React patterns, not on production-grade features like error boundaries, advanced performance optimization, or comprehensive error handling.

Happy learning! 🎉
