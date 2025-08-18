<script>
  import "../app.css";
  import { page } from "$app/stores";
</script>

<svelte:head>
  <title>Blog Platform</title>
  <meta
    name="description"
    content="A beautiful blog platform built with Svelte and Tailwind CSS"
  />
</svelte:head>

<div class="min-h-screen bg-gray-50 flex flex-col">
  <!-- Navigation -->
  <nav class="bg-white shadow-sm border-b border-gray-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16">
        <div class="flex items-center">
          <a href="/" class="flex items-center space-x-2">
            <div
              class="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center"
            >
              <span class="text-white font-bold text-lg">B</span>
            </div>
            <span class="text-xl font-bold text-gray-900">Blog Platform</span>
          </a>
        </div>

        <div class="flex items-center space-x-4">
          <a
            href="/"
            class="text-gray-600 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 {$page
              .url.pathname === '/'
              ? 'text-primary-600'
              : ''}"
          >
            Home
          </a>
          <a
            href="/create"
            class="text-gray-600 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 {$page.url.pathname.startsWith(
              '/create'
            )
              ? 'text-primary-600'
              : ''}"
          >
            Create Post
          </a>
        </div>
      </div>
    </div>
  </nav>

  <!-- Main Content -->
  <main class="flex-1">
    <slot />
  </main>

  <!-- Footer -->
  <footer class="bg-white border-t border-gray-200 mt-16">
    <div class="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div class="text-center text-gray-500 text-sm">
        <p>&copy; 2024 Blog Platform. Built with Svelte and Tailwind CSS.</p>
      </div>
    </div>
  </footer>
</div>
