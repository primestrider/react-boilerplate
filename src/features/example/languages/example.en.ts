export default {
  feature_title: "This is Example",

  tabs: {
    example: "Example",
    form: "Example Form",
    tanstack: "Example Tanstack",
  },

  view: {
    title: "This is Example View",
  },

  ui: {
    title: "UI Example Component",
    description:
      "This page shows simple UI component examples: counter, input, button, toggle, badge, alert, progress, and stat cards.",
    counter: {
      title: "Counter",
      description: "Button interaction with state.",
    },
    input: {
      title: "Text Input",
      description: "Controlled input demo with useState.",
      placeholder: "Type something...",
      label: "Text input",
      preview: "Preview:",
      empty: "Not filled in yet",
    },
    buttons: {
      title: "Button Variants",
      primary: "Primary",
      secondary: "Secondary",
      success: "Success",
      danger: "Danger",
    },
    toggle: {
      title: "Toggle",
      status: "Status:",
      label: "Toggle status",
      on: "ON",
      off: "OFF",
    },
    badges: {
      title: "Badges",
      info: "Info",
      success: "Success",
      warning: "Warning",
      error: "Error",
    },
    progress: {
      title: "Progress Bar",
    },
    alerts: {
      info: "This is an Info alert.",
      success: "This is a Success alert.",
      error: "This is an Error alert.",
    },
  },

  tanstack: {
    title: "TanStack Query JSONPlaceholder Demo",
    status: "Status:",
    loading: "loading...",
    error: "error",
    success: "success",
    loaded_posts_one: "loaded {{count}} post",
    loaded_posts_other: "loaded {{count}} posts",
    loaded_comments_one: "loaded {{count}} comment",
    loaded_comments_other: "loaded {{count}} comments",
    posts_title: "Posts",
    create_post: "Create Sample Post",
    creating: "Creating...",
    last_created: "Last created post (fake):",
    single_post_title: "Single Post (ID = {{id}})",
    comments_title: "Comments for Post #{{id}}",
    sample_post: {
      title: "Sample Post from React Query",
      body: "This is a fake post created only for demo purposes.",
    },
  },

  form: {
    title: "Example Form",
    login_title: "Login User",
    todo_title: "Add Todo",
    current_user: "Current user:",
    logged_in: "(logged in)",
    not_logged_in: "(not logged in)",

    input: {
      name: {
        label: "Name",
      },
      todo_title: {
        label: "Todo Title",
      },
    },

    button: {
      login: "Login",
      add_todo: "Add Todo",
      toggle: "toggle",
      remove: "remove",
      toggle_named: "toggle {{title}}",
      remove_named: "remove {{title}}",
    },

    errors: {
      name_min: "Name must be at least {{min}} characters",
      name_max: "Name must be at most {{max}} characters",
      todo_min: "Todo title must be at least {{min}} characters",
      todo_max: "Todo title must be at most {{max}} characters",
    },
  },
}
