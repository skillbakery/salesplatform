// In-memory customer collection. It resets every time the server restarts.
// Lab 14 deletes this file and moves the data into PostgreSQL.
export const customers = [
  {
    id: 1,
    name: "Amara Okafor",
    email: "amara@brightline.example",
    phone: "5550142233",
    company: "Brightline Retail",
    status: "active",
  },
  {
    id: 2,
    name: "Diego Marquez",
    email: "diego@northwind.example",
    phone: "5550178812",
    company: "Northwind Traders",
    status: "active",
  },
  {
    id: 3,
    name: "Hannah Lee",
    email: "hannah@cobaltco.example",
    phone: "5550113390",
    company: "Cobalt & Co",
    status: "inactive",
  },
  {
    id: 4,
    name: "Ivan Petrov",
    email: "ivan@summitgear.example",
    phone: "5550166741",
    company: "Summit Gear",
    status: "active",
  },
  {
    id: 5,
    name: "Priya Natarajan",
    email: "priya@lumenlabs.example",
    phone: "5550190057",
    company: "Lumen Labs",
    status: "active",
  },
  {
    id: 6,
    name: "Samuel Osei",
    email: "samuel@harborfoods.example",
    phone: "5550134468",
    company: "Harbor Foods",
    status: "inactive",
  },
  {
    id: 7,
    name: "Chloe Martin",
    email: "chloe@pinecrest.example",
    phone: "5550152279",
    company: "Pinecrest Studio",
    status: "active",
  },
  {
    id: 8,
    name: "Kenji Watanabe",
    email: "kenji@orbitalsys.example",
    phone: "5550187730",
    company: "Orbital Systems",
    status: "active",
  },
];

let lastId = customers.length;

export function nextId() {
  lastId += 1;
  return lastId;
}
