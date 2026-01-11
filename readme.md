# Custom React Form Hook (Learning Version)

A learning-focused custom React hook for handling forms, validation, and submission logic **without using any third-party form libraries**.

This project is designed to help developers understand how popular form libraries like **Formik** or **React Hook Form** work internally.

---

## ✨ Features

- Centralized form state management
- Custom validation support
- Field-level error handling
- `touched` state for better UX
- Reusable and scalable design
- No external dependencies

---

## 📦 Tech Stack

- React (Hooks API)
- JavaScript (ES6+)
- Tailwind CSS (used only for demo UI)

---

## 🚀 Usage Example

```js
const {
  values,
  errors,
  touched,
  handleChange,
  handleBlur,
  handleSubmit,
} = useForm({
  initialValues: {
    email: "",
    password: "",
  },
  validate(values) {
    const errors = {};

    if (!values.email) {
      errors.email = "Email is required";
    }

    return errors;
  },
  onSubmit(values) {
    console.log(values);
  },
});


```
---
## 🧠 Design Philosophy

- **Learning-first, not magic**  
  Everything is written to be understandable, not hidden behind abstractions.

- **Explicit logic over clever shortcuts**  
  Readability and clarity are prioritized over overly smart code.

- **Defensive coding to prevent crashes**  
  The hook is designed to fail safely even if the user makes mistakes.

- **API design inspired by real-world form libraries**  
  Concepts are influenced by libraries like Formik and React Hook Form.

---

## 📁 Folder Structure

```txt
src/
 ├─ hooks/
 │   └─ useForm.js
 └─ LoginForm.jsx
```
---

# ⚠️ Current Limitations

- No async validation support

- No schema-based validation

- No TypeScript support (yet)

---
# 🔮 Future Improvements

- Async submit handling

- Schema validation (Yup / Zod)

- TypeScript support

- Performance optimization

- Dedicated documentation website
---


# 📚 Learning Outcome

- By building and studying this hook, you will understand:

- How custom React hooks work internally

- How form libraries are designed

- How to manage complex form state cleanly

- How to think like a library developer, not just an app developer

---

# 📝 License

MIT — free to use and modify for learning and future open-source projects.