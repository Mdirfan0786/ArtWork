# 🎨 Artwork DataTable – Advanced Multi-Page Selection

An advanced paginated DataTable built using **React, TypeScript, and PrimeReact** that supports:

- Lazy loading from external API
- Multi-page row selection
- Custom row selection (select N rows across pages)
- Persistent selection across pagination
- Smart select-all behavior (page-wise control)

---

## 🌐 Live Demo:

https://artwork-table-codecreafter.netlify.app/

---

## 🚀 Features

✅ Lazy loading with pagination  
✅ Multi-page selection persistence  
✅ Custom "Select N Rows" feature  
✅ Smart Select-All (only affects current page)  
✅ Real-time selected rows counter  
✅ Clean UI using PrimeReact  
✅ Type-safe implementation with TypeScript

---

## 🧠 Special Logic Implemented

- Maintains selected row IDs using `Set`
- Supports selecting rows across multiple pages
- Handles dynamic selection using pending selection logic
- Prevents unwanted deselection of rows from other pages
- Maintains single source of truth for selection state

---

## 🛠️ Tech Stack

- React
- TypeScript
- PrimeReact
- PrimeIcons
- Vite
- REST API (Art Institute of Chicago API)

---

## 📦 Installation

Clone the repository:

```bash
git clone https://github.com/Mdirfan0786/ArtWork.git
cd artwork
```

Install dependencies:

```bash
npm install
```

Run the project:

```bash
npm run dev
```

---

## 🌍 API Used

Art Institute of Chicago API  
https://api.artic.edu/api/v1/artworks

---

## 📸 Demo Features

- Select rows individually
- Select all rows on current page
- Select N rows across multiple pages
- Persistent selection after page navigation

---

## 📌 Why This Project?

This project demonstrates advanced state management, controlled selection logic, pagination handling, and real-world UI behavior implementation — suitable for frontend interviews and production-ready applications.

---

## 👨‍💻 Author

MD IRFAN

📬 Contact

If you want to connect or collaborate with me:

GitHub: https://github.com/Mdirfan0786

Portfolio: https://apna-portfolio-drab.vercel.app/

⭐ If you like this project, please consider giving it a star on GitHub!
