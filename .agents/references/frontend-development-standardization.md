# Frontend Development Rule & Standardization

## 1. Tujuan Standarisasi

Standarisasi frontend dibuat untuk memastikan seluruh pengembangan aplikasi memiliki pola yang konsisten, mudah dipahami, mudah dikembangkan, dan mudah dipelihara oleh seluruh anggota tim.

Dokumen ini menjadi acuan utama bagi developer frontend dalam menulis kode, menyusun struktur folder, membuat komponen, mengelola state, menghubungkan API, melakukan styling, dan menyiapkan fitur sebelum masuk ke tahap review maupun deployment.

Prinsip utama frontend development:

```txt
Clean Code
Consistent Structure
Reusable Component
Typed Data
Clear Responsibility
Maintainable Feature
Scalable Architecture
```

Setiap kode yang dibuat tidak hanya harus berjalan, tetapi juga harus mudah dibaca, diuji, diperbaiki, dan dikembangkan kembali oleh developer lain.

---

## 2. Technology Standard

Frontend project wajib menggunakan teknologi yang telah disepakati oleh tim.

### 2.1 Framework

Framework utama:

```txt
React.js / Next.js
```

Untuk project berbasis SSR, SEO, routing kompleks, dan aplikasi enterprise, disarankan menggunakan Next.js.

### 2.2 Language

Seluruh frontend wajib menggunakan:

```txt
TypeScript
```

JavaScript murni tidak disarankan untuk project production, kecuali terdapat kebutuhan khusus.

### 2.3 Styling

Styling menggunakan salah satu standar berikut sesuai project:

```txt
Tailwind CSS
CSS Module
Styled Component
Design System internal
Component Library yang disepakati
```

Dalam satu project, styling tidak boleh dicampur secara sembarangan.

Contoh tidak disarankan:

```txt
Sebagian halaman pakai Tailwind
Sebagian halaman pakai inline style
Sebagian halaman pakai CSS global tanpa standar
```

### 2.4 Form

Form handling menggunakan:

```txt
React Hook Form
```

Validation schema menggunakan:

```txt
Zod / Yup
```

### 2.5 API Handling

API call wajib dibuat terpusat melalui:

```txt
Service layer
Fetcher helper
Query layer
```

Tidak boleh melakukan fetch berulang langsung di banyak component tanpa struktur yang jelas.

### 2.6 State Management

State management disesuaikan dengan kebutuhan:

```txt
useState / useReducer untuk local state
Context untuk shared state sederhana
Zustand / Redux Toolkit untuk global state kompleks
React Query / TanStack Query untuk server state
```

### 2.7 Code Quality

Setiap project wajib memiliki:

```txt
ESLint
Prettier
TypeScript check
Build check
```

---

## 3. Project Structure Standard

Frontend wajib menggunakan struktur folder yang rapi dan berbasis fitur.

### 3.1 Struktur Umum

```txt
src/
├── app/ atau pages/
├── components/
│   ├── ui/
│   ├── layout/
│   └── shared/
├── features/
│   └── feature-name/
│       ├── components/
│       ├── hooks/
│       ├── services/
│       ├── schemas/
│       ├── types/
│       ├── constants/
│       └── utils/
├── hooks/
├── lib/
├── services/
├── store/
├── types/
├── utils/
├── constants/
└── config/
```

### 3.2 Penjelasan Folder

#### `app/` atau `pages/`

Digunakan untuk routing utama aplikasi.

Rule:

```txt
Hanya berisi routing, layout page, dan komposisi feature.
Tidak boleh berisi business logic yang terlalu kompleks.
Tidak boleh langsung berisi API logic panjang.
```

#### `components/ui/`

Berisi komponen UI reusable tingkat dasar.

Contoh:

```txt
Button
Input
Textarea
Select
Modal
Dialog
Badge
Card
Table
Pagination
Checkbox
Radio
DatePicker
```

Rule:

```txt
Komponen di folder ui harus bersifat general.
Tidak boleh mengandung logic bisnis spesifik.
Tidak boleh bergantung pada satu fitur tertentu.
```

Contoh buruk:

```txt
components/ui/UserApprovalButton.tsx
```

Contoh baik:

```txt
components/ui/Button.tsx
```

#### `components/layout/`

Berisi komponen layout utama aplikasi.

Contoh:

```txt
MainLayout
DashboardLayout
AuthLayout
Sidebar
Navbar
Header
Footer
Breadcrumb
```

#### `components/shared/`

Berisi komponen reusable yang lebih spesifik dibanding `ui`, tetapi masih dapat dipakai lintas fitur.

Contoh:

```txt
StatusBadge
ConfirmDeleteDialog
DataTableWrapper
PageHeader
SearchInput
FilterPanel
```

#### `features/`

Berisi seluruh logic dan komponen yang berhubungan dengan satu fitur tertentu.

Contoh:

```txt
features/user-management/
features/auth/
features/dashboard/
features/report/
features/employee/
features/setting/
```

Struktur feature:

```txt
features/user-management/
├── components/
│   ├── user-form.tsx
│   ├── user-table.tsx
│   └── user-filter.tsx
├── hooks/
│   └── use-user-query.ts
├── services/
│   └── user-service.ts
├── schemas/
│   └── user-schema.ts
├── types/
│   └── user-type.ts
├── constants/
│   └── user-constant.ts
└── utils/
    └── user-helper.ts
```

Rule:

```txt
Semua file yang hanya digunakan oleh fitur tersebut wajib diletakkan di dalam folder feature.
Jangan mencampur logic antar fitur.
Jangan membuat folder global untuk file yang sebenarnya hanya dipakai satu fitur.
```

---

## 4. Naming Convention Standard

### 4.1 Folder Name

Gunakan format:

```txt
kebab-case
```

Contoh:

```txt
user-management
employee-report
dashboard-summary
auth-session
```

### 4.2 File Name

Gunakan format:

```txt
kebab-case
```

Contoh:

```txt
user-form.tsx
user-table.tsx
user-service.ts
user-schema.ts
use-user-query.ts
format-currency.ts
```

Tidak disarankan:

```txt
UserForm.tsx
userForm.tsx
USER_FORM.tsx
formuser.tsx
```

### 4.3 Component Name

Gunakan format:

```txt
PascalCase
```

Contoh:

```tsx
UserForm
UserTable
DashboardCard
ApprovalModal
```

### 4.4 Function Name

Gunakan format:

```txt
camelCase
```

Contoh:

```ts
getUserList
createUser
updateUserStatus
handleSubmitForm
formatDate
```

### 4.5 Variable Name

Gunakan format:

```txt
camelCase
```

Contoh:

```ts
isLoading
isSubmitting
selectedUser
currentPage
totalData
```

### 4.6 Constant Name

Gunakan format:

```txt
UPPER_SNAKE_CASE
```

Contoh:

```ts
API_BASE_URL
DEFAULT_PAGE_SIZE
MAX_FILE_SIZE
USER_STATUS_OPTIONS
```

---

## 5. Component Standard

### 5.1 Prinsip Component

Setiap component wajib memiliki satu tanggung jawab utama.

Component yang baik harus:

```txt
Mudah dibaca
Mudah digunakan ulang
Mudah dites
Tidak terlalu panjang
Tidak mencampur terlalu banyak logic
Memiliki props yang jelas
Menggunakan TypeScript
```

### 5.2 Batasan Ukuran Component

Sebagai standar:

```txt
Component kecil: 20–80 baris
Component sedang: 80–150 baris
Component besar: maksimal ±200 baris
```

Jika component sudah lebih dari 200 baris, developer wajib mengevaluasi apakah component perlu dipecah.

Contoh pemecahan:

```txt
user-page.tsx
├── user-filter.tsx
├── user-table.tsx
├── user-form-modal.tsx
└── user-delete-dialog.tsx
```

### 5.3 UI Component

UI component tidak boleh membawa business logic.

Contoh baik:

```tsx
type ButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
};

export function Button({
  children,
  onClick,
  disabled = false,
  type = "button",
}: ButtonProps) {
  return (
    <button type={type} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}
```

Contoh buruk:

```tsx
export function Button() {
  const submitUser = async () => {
    await fetch("/api/users");
  };

  return <button onClick={submitUser}>Submit</button>;
}
```

Alasan buruk:

```txt
Button menjadi terikat dengan API user.
Button tidak reusable.
Logic bisnis masuk ke komponen UI.
```

### 5.4 Page Component

Page component sebaiknya hanya menjadi tempat komposisi fitur.

Contoh:

```tsx
export default function UserManagementPage() {
  return <UserManagementContainer />;
}
```

Rule:

```txt
Page tidak boleh terlalu penuh dengan logic.
Page tidak boleh menjadi tempat semua component ditulis sekaligus.
Page tidak boleh berisi fetch, form, table, dan modal dalam satu file besar.
```

---

## 6. Props Standard

### 6.1 Props Wajib Typed

Setiap props wajib memiliki type.

Contoh:

```tsx
type UserCardProps = {
  name: string;
  email: string;
  role?: string;
  isActive: boolean;
};

export function UserCard({
  name,
  email,
  role,
  isActive,
}: UserCardProps) {
  return (
    <div>
      <h3>{name}</h3>
      <p>{email}</p>
      {role && <span>{role}</span>}
      <span>{isActive ? "Active" : "Inactive"}</span>
    </div>
  );
}
```

### 6.2 Nama Props Harus Jelas

Contoh buruk:

```tsx
<UserCard data={data} flag={true} />
```

Contoh baik:

```tsx
<UserCard user={user} isSelected={true} />
```

### 6.3 Hindari Props Terlalu Banyak

Jika props terlalu banyak, gunakan object yang jelas.

Contoh kurang baik:

```tsx
<UserForm
  id={id}
  name={name}
  email={email}
  phone={phone}
  address={address}
  role={role}
  status={status}
/>
```

Contoh lebih baik:

```tsx
<UserForm user={user} />
```

### 6.4 Boolean Props

Boolean props harus menggunakan nama yang natural.

Contoh baik:

```txt
isLoading
isDisabled
isOpen
hasError
canSubmit
shouldShowModal
```

Contoh buruk:

```txt
loading
disabled
open
error
flag
status
```

---

## 7. TypeScript Standard

### 7.1 Wajib Menggunakan TypeScript

TypeScript wajib digunakan untuk:

```txt
Component props
API response
Form values
State object
Utility function
Service function
Table data
Filter data
```

### 7.2 Hindari `any`

Penggunaan `any` tidak diperbolehkan kecuali terdapat alasan teknis yang jelas.

Contoh buruk:

```ts
function formatUser(data: any) {
  return data.name;
}
```

Contoh baik:

```ts
type User = {
  id: string;
  name: string;
  email: string;
};

function formatUser(data: User) {
  return data.name;
}
```

### 7.3 Gunakan `unknown` Jika Tipe Belum Pasti

Contoh:

```ts
function handleError(error: unknown) {
  if (error instanceof Error) {
    return error.message;
  }

  return "Unexpected error";
}
```

### 7.4 Penempatan Type

Shared type:

```txt
src/types/
```

Feature-specific type:

```txt
src/features/user-management/types/
```

Contoh:

```ts
export type UserStatus = "active" | "inactive" | "blocked";

export type User = {
  id: string;
  name: string;
  email: string;
  status: UserStatus;
};
```

---

## 8. API Service Standard

### 8.1 Semua API Wajib Melalui Service

Tidak boleh melakukan API call langsung di component UI secara berulang.

Contoh buruk:

```tsx
useEffect(() => {
  fetch("/api/users")
    .then((res) => res.json())
    .then((data) => setUsers(data));
}, []);
```

Contoh baik:

```ts
// user-service.ts

export async function getUsers() {
  const response = await apiClient.get("/users");
  return response.data;
}
```

Lalu digunakan di hook:

```ts
export function useUserQuery() {
  return useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
  });
}
```

### 8.2 Struktur Service

```txt
features/user-management/services/user-service.ts
```

Contoh:

```ts
import { apiClient } from "@/lib/api-client";
import type { User, CreateUserPayload } from "../types/user-type";

export async function getUsers(): Promise<User[]> {
  const response = await apiClient.get("/users");
  return response.data;
}

export async function createUser(payload: CreateUserPayload): Promise<User> {
  const response = await apiClient.post("/users", payload);
  return response.data;
}
```

### 8.3 API Client Terpusat

API client wajib dibuat satu pintu.

Contoh:

```ts
// lib/api-client.ts

export const apiClient = {
  async get(url: string) {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}${url}`);

    if (!response.ok) {
      throw new Error("Failed to fetch data");
    }

    return response.json();
  },
};
```

Rule:

```txt
Base URL tidak boleh hardcode di setiap service.
Token handling tidak boleh ditulis berulang.
Error handling harus konsisten.
Header harus dikelola dari satu tempat.
```

---

## 9. Data Fetching Standard

### 9.1 Loading State

Setiap data utama wajib memiliki loading state.

Contoh:

```tsx
if (isLoading) {
  return <UserTableSkeleton />;
}
```

### 9.2 Error State

Setiap request wajib memiliki error state.

Contoh:

```tsx
if (isError) {
  return <ErrorState message="Data user gagal dimuat. Silakan coba lagi." />;
}
```

### 9.3 Empty State

Jika data kosong, tidak boleh menampilkan halaman blank.

Contoh:

```tsx
if (!users.length) {
  return <EmptyState message="Belum ada data user." />;
}
```

### 9.4 Refetch Standard

Refetch dilakukan setelah:

```txt
Create data berhasil
Update data berhasil
Delete data berhasil
Filter berubah
Pagination berubah
Search berubah
```

---

## 10. Form Standard

### 10.1 Struktur Form

Form wajib memiliki:

```txt
Default value
Validation schema
Error message
Loading state
Submit handler
Success feedback
Error feedback
Reset behavior jika dibutuhkan
```

### 10.2 Schema Validation

Contoh:

```ts
import { z } from "zod";

export const userSchema = z.object({
  name: z.string().min(1, "Nama wajib diisi"),
  email: z.string().email("Format email tidak valid"),
  role: z.string().min(1, "Role wajib dipilih"),
});

export type UserFormValues = z.infer<typeof userSchema>;
```

### 10.3 Submit Button

Submit button wajib memiliki loading dan disabled state.

Contoh:

```tsx
<Button type="submit" disabled={isSubmitting}>
  {isSubmitting ? "Menyimpan..." : "Simpan"}
</Button>
```

Rule:

```txt
Tidak boleh user submit berkali-kali saat request masih berjalan.
Tidak boleh form dikirim jika validasi gagal.
Error message harus muncul di field terkait.
```

### 10.4 Error Message

Contoh baik:

```txt
Nama wajib diisi.
Format email tidak valid.
Password minimal 8 karakter.
```

Contoh buruk:

```txt
Invalid input.
Error.
Failed.
```

---

## 11. State Management Standard

### 11.1 Local State

Gunakan local state untuk data yang hanya dipakai dalam satu component.

Contoh:

```tsx
const [isOpen, setIsOpen] = useState(false);
const [selectedUser, setSelectedUser] = useState<User | null>(null);
```

### 11.2 Global State

Gunakan global state hanya untuk data yang benar-benar digunakan lintas halaman atau lintas fitur.

Contoh:

```txt
User session
Theme
Sidebar state
Permission
Global notification
```

### 11.3 Server State

Data dari API sebaiknya tidak dimasukkan ke global state manual jika sudah menggunakan query library.

Contoh server state:

```txt
User list dari API
Detail data dari API
Report data dari API
Notification list dari API
```

Rule:

```txt
Jangan semua data dimasukkan ke global state.
Jangan membuat state duplikat antara local dan global.
Jangan menyimpan response API besar di localStorage.
```

---

## 12. Styling Standard

### 12.1 Konsistensi Styling

Styling wajib konsisten mengikuti design system.

Rule:

```txt
Gunakan spacing yang konsisten.
Gunakan font size yang konsisten.
Gunakan warna dari design token.
Gunakan component reusable untuk elemen yang sering dipakai.
```

### 12.2 Hindari Inline Style

Contoh buruk:

```tsx
<div style={{ marginTop: 17, color: "#333333", fontSize: 13 }}>
  Content
</div>
```

Contoh baik:

```tsx
<div className="mt-4 text-sm text-gray-700">
  Content
</div>
```

### 12.3 Hindari Arbitrary Value Berlebihan

Contoh kurang baik:

```tsx
<div className="mt-[17px] text-[13px] rounded-[7px]">
```

Contoh baik:

```tsx
<div className="mt-4 text-sm rounded-md">
```

Arbitrary value hanya boleh digunakan jika memang tidak ada pilihan token yang sesuai.

### 12.4 Responsive Design

Setiap halaman wajib dicek minimal pada ukuran:

```txt
Mobile
Tablet
Desktop
Large screen
```

Rule:

```txt
Layout tidak boleh pecah di mobile.
Table harus memiliki solusi responsive.
Button action tidak boleh keluar layar.
Modal harus tetap bisa digunakan di layar kecil.
```

---

## 13. Table Standard

Setiap table wajib memiliki:

```txt
Loading state
Empty state
Error state
Pagination
Search/filter jika dibutuhkan
Consistent action column
Consistent date format
Consistent status badge
```

### 13.1 Action Column

Gunakan nama action yang konsisten.

Standar:

```txt
Lihat
Ubah
Hapus
Detail
Unduh
Kirim
```

Jangan mencampur istilah berbeda untuk aksi yang sama.

Contoh buruk:

```txt
Lihat
View
Open
Preview
Detail
```

Pilih satu istilah dan gunakan secara konsisten.

### 13.2 Status Badge

Status harus distandarkan.

Contoh:

```txt
Aktif
Tidak Aktif
Menunggu
Disetujui
Ditolak
Selesai
Gagal
```

Jangan menampilkan status mentah dari backend jika tidak user friendly.

Contoh buruk:

```txt
WAITING_APPROVAL
APPROVED_BY_ADMIN
REJECTED_FINAL
```

Contoh baik:

```txt
Menunggu Persetujuan
Disetujui Admin
Ditolak
```

---

## 14. Error Handling Standard

### 14.1 Error Untuk User

Error teknis tidak boleh ditampilkan mentah kepada user.

Contoh buruk:

```txt
TypeError: Cannot read properties of undefined
```

Contoh baik:

```txt
Data gagal dimuat. Silakan coba beberapa saat lagi.
```

### 14.2 Error Untuk Developer

Detail error teknis boleh dicatat di console hanya untuk development.

Rule:

```txt
Console log debug tidak boleh tertinggal di production.
Error production sebaiknya dikirim ke monitoring/logging tools.
```

### 14.3 Error State Wajib

Setiap fitur async wajib punya:

```txt
Loading
Success
Error
Empty
```

---

## 15. Authentication & Authorization Standard

### 15.1 Authentication

Frontend wajib mengecek session sebelum user masuk ke halaman protected.

Rule:

```txt
User belum login diarahkan ke halaman login.
Session expired diarahkan kembali ke login.
Token tidak boleh hardcode.
Token tidak boleh disimpan sembarangan.
```

### 15.2 Authorization

Frontend boleh menyembunyikan menu atau action berdasarkan role, tetapi validasi utama tetap wajib dilakukan oleh backend.

Rule:

```txt
Frontend hanya membantu tampilan.
Backend tetap menjadi sumber validasi hak akses.
Jangan mengandalkan hidden button sebagai keamanan utama.
```

Contoh:

```tsx
{canEditUser && (
  <Button onClick={handleEdit}>
    Ubah
  </Button>
)}
```

### 15.3 Sensitive Data

Tidak boleh menyimpan data sensitif di:

```txt
localStorage
sessionStorage
public env
frontend source code
```

Contoh data sensitif:

```txt
Secret key
Private API key
Database credential
Service account
Password
Token permanen
```

---

## 16. Environment Variable Standard

### 16.1 File Environment

Gunakan file sesuai environment:

```txt
.env.local
.env.development
.env.staging
.env.production
.env.example
```

### 16.2 Rule

```txt
File .env asli tidak boleh di-commit.
Wajib menyediakan .env.example.
Variable public harus menggunakan prefix sesuai framework.
Secret tidak boleh masuk frontend.
```

Contoh Next.js:

```txt
NEXT_PUBLIC_API_BASE_URL=
NEXT_PUBLIC_APP_ENV=
```

Contoh `.env.example`:

```txt
NEXT_PUBLIC_API_BASE_URL=https://api.example.com
NEXT_PUBLIC_APP_ENV=development
```

---

## 17. Security Standard

Frontend wajib memperhatikan keamanan dasar.

Rule:

```txt
Jangan expose secret key.
Jangan render HTML mentah tanpa sanitasi.
Jangan percaya input dari user.
Jangan simpan token sensitif sembarangan.
Jangan bypass role hanya dari frontend.
Validasi tetap dilakukan di backend.
```

### 17.1 Dangerous HTML

Jika menggunakan:

```tsx
dangerouslySetInnerHTML
```

Maka konten harus dipastikan aman atau sudah disanitasi.

Contoh:

```tsx
<div dangerouslySetInnerHTML={{ __html: sanitizedHtml }} />
```

Rule:

```txt
Jangan render HTML dari user tanpa sanitasi.
Jangan render HTML dari API jika sumbernya tidak terpercaya.
```

---

## 18. Performance Standard

### 18.1 Data

Rule:

```txt
Jangan load data besar sekaligus.
Gunakan pagination.
Gunakan filter dari backend jika data besar.
Gunakan debounce untuk search.
Gunakan caching untuk data yang sering dipakai.
```

### 18.2 Image

Rule:

```txt
Gunakan image optimization.
Jangan pakai image terlalu besar tanpa kompresi.
Gunakan width dan height yang jelas.
Gunakan lazy loading jika memungkinkan.
```

### 18.3 Rendering

Rule:

```txt
Hindari re-render tidak perlu.
Pecah component jika terlalu berat.
Gunakan memoization hanya jika dibutuhkan.
Jangan import library besar untuk fungsi kecil.
```

### 18.4 Bundle

Rule:

```txt
Hindari dependency tidak perlu.
Gunakan dynamic import untuk component berat.
Jangan import semua icon jika hanya butuh satu.
```

Contoh buruk:

```ts
import * as Icons from "icon-library";
```

Contoh baik:

```ts
import { SearchIcon } from "icon-library";
```

---

## 19. Accessibility Standard

Minimal accessibility yang wajib dipenuhi:

```txt
Input memiliki label.
Button memiliki text atau aria-label.
Modal bisa ditutup.
Warna text memiliki kontras yang cukup.
Tidak hanya mengandalkan warna untuk membedakan status.
Form error mudah dipahami.
Navigasi dapat digunakan dengan keyboard.
```

Contoh:

```tsx
<label htmlFor="email">Email</label>
<input id="email" type="email" />
```

Contoh button icon:

```tsx
<button type="button" aria-label="Tutup modal">
  X
</button>
```

---

## 20. UX Standard

### 20.1 Feedback User

Setiap aksi penting wajib memberikan feedback.

Contoh aksi:

```txt
Simpan data
Hapus data
Upload file
Kirim data
Approve/reject
Login/logout
```

Feedback dapat berupa:

```txt
Toast
Alert
Modal confirmation
Inline message
Redirect state
```

### 20.2 Confirmation

Aksi berisiko wajib menggunakan confirmation.

Contoh:

```txt
Hapus data
Batalkan pengajuan
Kirim final
Approve final
Reject final
Reset password
```

Contoh copy:

```txt
Apakah Anda yakin ingin menghapus data ini?
Data yang sudah dihapus tidak dapat dikembalikan.
```

### 20.3 Empty State

Empty state harus membantu user memahami kondisi halaman.

Contoh buruk:

```txt
No data
```

Contoh baik:

```txt
Belum ada data pengguna.
Silakan tambah pengguna baru untuk mulai menggunakan fitur ini.
```

---

## 21. Git Standard

### 21.1 Branch Naming

Gunakan format:

```txt
feature/nama-fitur
fix/nama-bug
hotfix/nama-perbaikan
refactor/nama-refactor
chore/nama-task
```

Contoh:

```txt
feature/user-management
fix/login-validation
hotfix/production-auth-error
refactor/dashboard-layout
chore/update-dependencies
```

### 21.2 Commit Message

Gunakan format:

```txt
type: message
```

Type yang digunakan:

```txt
feat
fix
refactor
style
chore
docs
test
build
ci
```

Contoh:

```txt
feat: add user management page
fix: handle login error response
refactor: simplify dashboard layout
style: adjust button spacing
chore: update dependencies
```

Rule:

```txt
Satu commit fokus pada satu perubahan.
Jangan commit file yang tidak relevan.
Jangan commit file .env.
Jangan commit console log debug.
Jangan commit build artifact jika tidak diperlukan.
```

---

## 22. Pull Request Standard

Setiap pull request wajib memiliki deskripsi yang jelas.

Template PR:

```txt
Title:
[Feature/Fix/Refactor] Nama perubahan

Description:
Menjelaskan perubahan yang dilakukan.

Changes:
- Menambahkan ...
- Mengubah ...
- Memperbaiki ...

Testing:
- Sudah dites di local
- Sudah menjalankan lint
- Sudah menjalankan build
- Sudah cek responsive

Notes:
Catatan tambahan jika ada.
```

Checklist PR:

```txt
[ ] Code sudah sesuai requirement
[ ] UI sesuai design
[ ] Responsive sudah dicek
[ ] Tidak ada error console
[ ] Tidak ada TypeScript error
[ ] Tidak ada lint error
[ ] Loading state tersedia
[ ] Empty state tersedia
[ ] Error state tersedia
[ ] API service sudah dipisahkan
[ ] Component tidak terlalu besar
[ ] Tidak ada hardcoded credential
[ ] Tidak ada file tidak relevan
```

---

## 23. Code Review Standard

Reviewer wajib mengecek:

```txt
Struktur folder
Naming convention
Component responsibility
TypeScript typing
API handling
Error handling
Loading state
Empty state
Security issue
Performance issue
Responsive layout
Readability
Maintainability
```

Reviewer boleh meminta revisi jika:

```txt
Component terlalu besar
Banyak duplikasi kode
Menggunakan any tanpa alasan
API call ditulis langsung di banyak tempat
Tidak ada error handling
Tidak ada loading state
Styling tidak konsisten
Ada hardcoded credential
Ada console log production
```

---

## 24. Testing Standard

Minimal testing yang wajib dilakukan developer sebelum submit:

```txt
Fitur berjalan sesuai requirement.
Form bisa submit dengan data valid.
Form menampilkan error untuk data tidak valid.
Loading state muncul.
Error state muncul jika API gagal.
Empty state muncul jika data kosong.
Pagination berjalan.
Search/filter berjalan.
Responsive layout aman.
Tidak ada error console.
```

Untuk project yang memiliki automated test, gunakan:

```txt
Unit test untuk utility function
Component test untuk component penting
Integration test untuk flow utama
E2E test untuk critical journey
```

Critical journey contoh:

```txt
Login
Create data
Edit data
Delete data
Submit approval
Upload file
Download report
```

---

## 25. Build & Deployment Standard

Sebelum deployment, wajib menjalankan:

```bash
pnpm lint
pnpm build
```

atau sesuai package manager project.

Rule:

```txt
Build error tidak boleh diabaikan.
TypeScript error tidak boleh diabaikan.
Lint error tidak boleh diabaikan.
Warning besar harus dievaluasi.
Environment variable harus sesuai target deployment.
```

Deployment environment:

```txt
Development
Staging
Production
```

Rule:

```txt
Fitur baru masuk development terlebih dahulu.
Setelah review, naik ke staging.
Production hanya untuk versi yang sudah disetujui.
```

---

## 26. Documentation Standard

Setiap fitur kompleks wajib memiliki dokumentasi singkat.

Minimal dokumentasi:

```txt
Tujuan fitur
Lokasi folder/file utama
Endpoint yang digunakan
Role yang dapat mengakses
Flow utama
Catatan khusus
```

Contoh:

```txt
Feature: User Management

Tujuan:
Mengelola data user aplikasi.

Folder:
src/features/user-management

Endpoint:
GET /users
POST /users
PUT /users/:id
DELETE /users/:id

Role:
Admin

Catatan:
Delete user menggunakan confirmation modal.
```

---

## 27. Forbidden Practice

Hal-hal yang tidak diperbolehkan:

```txt
Menggunakan any tanpa alasan
Menulis API call langsung di banyak component
Membuat component terlalu besar
Menaruh semua file dalam satu folder
Hardcode credential
Hardcode base URL
Commit file .env
Menampilkan error teknis mentah ke user
Membiarkan halaman blank saat error
Tidak menyediakan loading state
Tidak menyediakan empty state
Menggunakan styling tidak konsisten
Menulis console log debug di production
Menggunakan nama variable tidak jelas
Menduplikasi logic yang sama di banyak tempat
```

Contoh variable buruk:

```ts
const data1 = [];
const temp = {};
const flag = true;
const x = "active";
```

Contoh variable baik:

```ts
const userList = [];
const selectedUser = {};
const isUserActive = true;
const userStatus = "active";
```

---

## 28. Definition of Done

Sebuah task frontend dianggap selesai jika memenuhi kriteria berikut:

```txt
Requirement sudah terpenuhi.
UI sesuai design.
Responsive sudah dicek.
API sudah terhubung dengan benar.
Loading state tersedia.
Empty state tersedia.
Error state tersedia.
Form validation tersedia.
Success/error feedback tersedia.
Component sudah rapi.
Code tidak duplikatif.
TypeScript aman.
Tidak ada lint error.
Tidak ada build error.
Tidak ada console error.
Tidak ada hardcoded credential.
Sudah dites manual.
Sudah siap direview.
```

---

## 29. Frontend Golden Rules

```txt
Do not write code only to make it work.
Write code that is clear, consistent, reusable, and maintainable.
```

Versi Indonesia:

```txt
Jangan menulis kode hanya agar fitur berjalan.
Tulis kode yang jelas, konsisten, dapat digunakan ulang, dan mudah dirawat.
```

Golden rule untuk tim:

```txt
Kode yang baik bukan hanya kode yang berjalan,
tetapi kode yang bisa dipahami dan dilanjutkan oleh developer lain.
```

