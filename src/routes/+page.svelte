<script>
  import { onMount } from "svelte";
  import { blogApi } from "$lib/api.js";
  import { goto } from "$app/navigation";

  let posts = [];
  let loading = true;
  let error = null;
  let selectedCategory = "all";

  const categories = [
    "all",
    "Programming",
    "Technology",
    "Design",
    "Business",
    "Lifestyle",
  ];

  onMount(async () => {
    try {
      posts = await blogApi.getAllPosts();
    } catch (err) {
      error = "Failed to load posts";
    } finally {
      loading = false;
    }
  });

  async function deletePost(id) {
    if (confirm("Are you sure you want to delete this post?")) {
      try {
        await blogApi.deletePost(id);
        posts = posts.filter((post) => post._id !== id);
      } catch (err) {
        alert("Failed to delete post");
      }
    }
  }

  function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }

  $: filteredPosts = posts.filter((post) => {
    const categoryMatch =
      selectedCategory === "all" || post.category === selectedCategory;
    return categoryMatch;
  });
</script>

<svelte:head>
  <title>Blog Platform</title>
</svelte:head>

<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
  <!-- Header -->
  <div class="text-center mb-12">
    <h1 class="text-4xl font-bold text-gray-900 mb-4">Welcome to Our Blog</h1>
    <p class="text-xl text-gray-600 max-w-3xl mx-auto">
      Discover insightful articles, tutorials, and stories from our community of
      writers and developers.
    </p>
  </div>

  <!-- Filters -->
  <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
    <div class="flex flex-wrap gap-4 items-center">
      <div class="flex items-center space-x-2">
        <label for="category" class="text-sm font-medium text-gray-700"
          >Category:</label
        >
        <select
          id="category"
          bind:value={selectedCategory}
          class="input py-1 px-3 text-sm"
        >
          {#each categories as category}
            <option value={category}
              >{category === "all" ? "All Categories" : category}</option
            >
          {/each}
        </select>
      </div>

      <a href="/create" class="btn-primary ml-auto">
        <svg
          class="w-4 h-4 mr-2"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M12 4v16m8-8H4"
          ></path>
        </svg>
        Create New Post
      </a>
    </div>
  </div>

  <!-- Loading State -->
  {#if loading}
    <div class="flex justify-center items-center py-16">
      <div
        class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"
      ></div>
    </div>
  {:else if error}
    <!-- Error State -->
    <div class="text-center py-16">
      <div class="text-red-600 mb-4">
        <svg
          class="w-16 h-16 mx-auto"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
          ></path>
        </svg>
      </div>
      <h3 class="text-lg font-medium text-gray-900 mb-2">
        Something went wrong
      </h3>
      <p class="text-gray-600 mb-4">{error}</p>
      <button on:click={() => window.location.reload()} class="btn-primary">
        Try Again
      </button>
    </div>
  {:else if filteredPosts.length === 0}
    <!-- Empty State -->
    <div class="text-center py-16">
      <div class="text-gray-400 mb-4">
        <svg
          class="w-16 h-16 mx-auto"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
          ></path>
        </svg>
      </div>
      <h3 class="text-lg font-medium text-gray-900 mb-2">No posts found</h3>
      <p class="text-gray-600 mb-4">
        Try adjusting your filters or create your first blog post.
      </p>
      <a href="/create" class="btn-primary">Create Your First Post</a>
    </div>
  {:else}
    <!-- Posts Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {#each filteredPosts as post (post._id)}
        <article class="card group hover:shadow-lg transition-all duration-300">
          <!-- Category Badge -->
          <div class="flex justify-end items-start mb-4">
            <span class="tag">{post.category}</span>
          </div>

          <!-- Title -->
          <h2
            class="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors duration-200 line-clamp-2"
          >
            {post.title}
          </h2>

          <!-- Content Preview -->
          <p class="text-gray-600 mb-4 line-clamp-3">
            {post.content}
          </p>

          <!-- Tags -->
          <div class="flex flex-wrap gap-2 mb-4">
            {#each post.tags.slice(0, 3) as tag}
              <span class="tag text-xs">{tag}</span>
            {/each}
            {#if post.tags.length > 3}
              <span class="tag text-xs">+{post.tags.length - 3}</span>
            {/if}
          </div>

          <!-- Meta Info -->
          <div class="border-t border-gray-100 pt-4">
            <div
              class="flex justify-between items-center text-sm text-gray-500 mb-3"
            >
              <span>By {post.author}</span>
              {#if post.publishDate}
                <span>{formatDate(post.publishDate)}</span>
              {/if}
            </div>

            <!-- Actions -->
            <div class="flex space-x-2">
              <a href="/edit/{post._id}" class="btn-secondary text-sm px-3">
                <svg
                  class="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                  ></path>
                </svg>
              </a>
              <button
                on:click={() => deletePost(post._id)}
                class="btn-danger text-sm px-3"
              >
                <svg
                  class="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  ></path>
                </svg>
              </button>
            </div>
          </div>
        </article>
      {/each}
    </div>
  {/if}
</div>

<style>
  .line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .line-clamp-3 {
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
</style>
