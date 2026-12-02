export default {
  feature_title: "Ini adalah Example",

  tabs: {
    example: "Contoh",
    form: "Contoh Form",
    tanstack: "Contoh Tanstack",
  },

  view: {
    title: "Ini adalah Halaman Contoh",
  },

  ui: {
    title: "Contoh Komponen UI",
    description:
      "Halaman ini berisi contoh berbagai komponen UI sederhana: counter, input, button, toggle, badge, alert, progress, dan kartu statistik.",
    counter: {
      title: "Counter",
      description: "Contoh interaksi tombol dengan state.",
    },
    input: {
      title: "Input Teks",
      description: "Demo controlled input dengan useState.",
      placeholder: "Ketik sesuatu...",
      label: "Input teks",
      preview: "Pratinjau:",
      empty: "Belum diisi",
    },
    buttons: {
      title: "Varian Tombol",
      primary: "Primary",
      secondary: "Secondary",
      success: "Success",
      danger: "Danger",
    },
    toggle: {
      title: "Toggle",
      status: "Status:",
      label: "Ubah status",
      on: "AKTIF",
      off: "NON-AKTIF",
    },
    badges: {
      title: "Badge",
      info: "Info",
      success: "Sukses",
      warning: "Peringatan",
      error: "Error",
    },
    progress: {
      title: "Progress Bar",
    },
    alerts: {
      info: "Ini adalah alert Info.",
      success: "Ini adalah alert Success.",
      error: "Ini adalah alert Error.",
    },
  },

  tanstack: {
    title: "Demo TanStack Query JSONPlaceholder",
    status: "Status:",
    loading: "memuat...",
    error: "gagal",
    success: "berhasil",
    // Indonesian has a single plural form ("other"); "_one" keeps the shape equal to English.
    loaded_posts_one: "{{count}} post dimuat",
    loaded_posts_other: "{{count}} post dimuat",
    loaded_comments_one: "{{count}} komentar dimuat",
    loaded_comments_other: "{{count}} komentar dimuat",
    posts_title: "Post",
    create_post: "Buat Post Contoh",
    creating: "Membuat...",
    last_created: "Post terakhir dibuat (palsu):",
    single_post_title: "Satu Post (ID = {{id}})",
    comments_title: "Komentar untuk Post #{{id}}",
    sample_post: {
      title: "Post Contoh dari React Query",
      body: "Ini post palsu yang dibuat hanya untuk demo.",
    },
  },

  form: {
    title: "Contoh Form",
    login_title: "Login Pengguna",
    todo_title: "Tambah Todo",
    current_user: "Pengguna saat ini:",
    logged_in: "(sudah masuk)",
    not_logged_in: "(belum masuk)",

    input: {
      name: {
        label: "Nama",
      },
      todo_title: {
        label: "Judul Todo",
      },
    },

    button: {
      login: "Masuk",
      add_todo: "Tambah Todo",
      toggle: "ubah",
      remove: "hapus",
      toggle_named: "ubah {{title}}",
      remove_named: "hapus {{title}}",
    },

    errors: {
      name_min: "Nama minimal {{min}} karakter",
      name_max: "Nama maksimal {{max}} karakter",
      todo_min: "Judul todo minimal {{min}} karakter",
      todo_max: "Judul todo maksimal {{max}} karakter",
    },
  },
}
