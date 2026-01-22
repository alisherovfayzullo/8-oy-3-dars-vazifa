// // ============== 1 ====================
// type Union = string | number;
// // ============== 2 ====================
// function Type(value: string | number): string {
//   if (typeof value === "string") {
//     return "matn";
//   } else {
//     return "raqam";
//   }
// }
// // ============== 3 ====================
// type Obj = {
//   id: number;
//   name: string;
//   age: number;
//   isStudent: boolean;
// };
export {};
// const user: Obj = {
//   id: 1,
//   name: "Fayzullo",
//   age: 16,
//   isStudent: true,
// };
// // ============== 4 ====================
// interface User {
//   id: number;
//   name: string;
//   age: number;
//   isStudent?: boolean;
// }
// const user1: User = {
//   id: 1,
//   name: "Fayzullo",
//   age: 16,
//   isStudent: true,
// };
// const user2: User = {
//   id: 2,
//   name: "Javohir",
//   age: 23,
// };
// // ============== 5 ====================
// type Tuple = [number, string, boolean?];
// const Array: Tuple[] = [
//   [1, "Fayzullo", true],
//   [2, "Aslam"],
//   [3, "Noname", false],
// ];
// // ============== 6 ====================
// type NumberArr = number[];
// const numbers: NumberArr = [1, 2, 3, 4, 5];
// // ============== 7 ====================
// enum Status {
//   Active = "Active",
// }
// interface User {
//   id: number;
//   name: string;
//   status?: Status;
// }
// const user1: User = {
//   id: 1,
//   name: "Fayzullo",
//   status: Status.Active,
// };
// const user2: User = {
//   id: 2,
//   name: "Xoshim",
// };
// ```````````````````````````````````
// 1) Type yarating va u o'zida union type saqlasin
// 2) Function yarating agar function matn qabul qilsa "Matn" so'zini, raqam qabul qilsa "Raqam" so'zini qaytarsin
// 3) Type orqali object type yarating. id, name, age hususiyatlari bo'lsin
// 4) Interface orqali object type yarating. hech bo'lmaganda bir dona optional propertysi bo'lsin
// 5) Ixtiyoriy tuple array yarating
// 6) Raqamlardan iborat arrayga type yarating
// 7) Ixtoyoriy Enum type yarating
//# sourceMappingURL=main.js.map