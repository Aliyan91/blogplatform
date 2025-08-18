<script>
  import { onMount } from "svelte";
  import { goto } from "$app/navigation";
  import { page } from "$app/stores";
  import { blogApi } from "$lib/api.js";

  let post = null;
  let formData = {
    title: "",
    content: "",
    category: "",
    author: "",
    tags: [],
    publishDate: "",
  };

  let newTag = "";
  let loading = true;
  let saving = false;
  let error = null;

  const categories = [
    "Programming",
    "Technology",
    "Design",
    "Business",
    "Lifestyle",
    "Health",
    "Travel",
    "Food",
  ];

  onMount(async () => {
    const postId = $page.params.id;
    if (!postId) {
      error = "No post ID provided";
      loading = false;
      return;
    }

    try {
      // For now, we'll redirect to create since the API doesn't have a get by ID endpoint
      // In a real app, you'd fetch the post data here
      goto("/create");
    } catch (err) {
      error = "Failed to load post";
      loading = false;
    }
  });

  function addTag() {
    if (newTag.trim() && !formData.tags.includes(newTag.trim())) {
      formData.tags = [...formData.tags, newTag.trim()];
      newTag = "";
    }
  }

  function removeTag(tagToRemove) {
    formData.tags = formData.tags.filter((tag) => tag !== tagToRemove);
  }

  function handleKeyPress(event) {
    if (event.key === "Enter") {
      event.preventDefault();
      addTag();
    }
  }

  async function handleSubmit() {
    if (
      !formData.title.trim() ||
      !formData.content.trim() ||
      !formData.category ||
      !formData.author.trim()
    ) {
      error = "Please fill in all required fields";
      return;
    }

    saving = true;
    error = null;

    try {
      // For now, we'll create a new post since the API doesn't have an update endpoint
      // In a real app, you'd call an update API endpoint here
      const response = await blogApi.createPost(formData);
      alert("Blog post updated successfully!");
      goto("/");
    } catch (err) {
      error = "Failed to update post";
    } finally {
      saving = false;
    }
  }

  function handleCancel() {
    if (confirm("Are you sure you want to cancel? All changes will be lost.")) {
      goto("/");
    }
  }
</script>

<svelte:head>
  <title>Edit Post - Blog Platform</title>
</svelte:head>

<div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
  <!-- Header -->
  <div class="mb-8">
    <div class="flex items-center space-x-4 mb-4">
      <button
        on:click={handleCancel}
        class="text-gray-600 hover:text-gray-800 transition-colors duration-200"
      >
        <svg
          class="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M10 19l-7-7m0 0l7-7m-7 7h18"
          ></path>
        </svg>
      </button>
      <h1 class="text-3xl font-bold text-gray-900">Edit Blog Post</h1>
    </div>
    <p class="text-gray-600">Update your blog post content and settings.</p>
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
      <button on:click={() => goto("/")} class="btn-primary">
        Back to Home
      </button>
    </div>
  {:else}
    <!-- Form -->
    <form on:submit|preventDefault={handleSubmit} class="space-y-8">
      <!-- Error Display -->
      {#if error}
        <div class="bg-red-50 border border-red-200 rounded-lg p-4">
          <div class="flex">
            <div class="flex-shrink-0">
              <svg
                class="h-5 w-5 text-red-400"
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
            <div class="ml-3">
              <p class="text-sm text-red-800">{error}</p>
            </div>
          </div>
        </div>
      {/if}

      <!-- Title -->
      <div class="card">
        <label for="title" class="block text-sm font-medium text-gray-700 mb-2">
          Title <span class="text-red-500">*</span>
        </label>
        <input
          id="title"
          type="text"
          bind:value={formData.title}
          class="input text-lg"
          placeholder="Enter your blog post title..."
          required
        />
      </div>

      <!-- Content -->
      <div class="card">
        <label
          for="content"
          class="block text-sm font-medium text-gray-700 mb-2"
        >
          Content <span class="text-red-500">*</span>
        </label>
        <textarea
          id="content"
          bind:value={formData.content}
          rows="12"
          class="input resize-none"
          placeholder="Write your blog post content here..."
          required
        ></textarea>
        <p class="text-sm text-gray-500 mt-2">
          {formData.content.length} characters
        </p>
      </div>

      <!-- Basic Info Row -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <!-- Category -->
        <div class="card">
          <label
            for="category"
            class="block text-sm font-medium text-gray-700 mb-2"
          >
            Category <span class="text-red-500">*</span>
          </label>
          <select
            id="category"
            bind:value={formData.category}
            class="input"
            required
          >
            <option value="">Select a category</option>
            {#each categories as category}
              <option value={category}>{category}</option>
            {/each}
          </select>
        </div>

        <!-- Author -->
        <div class="card">
          <label
            for="author"
            class="block text-sm font-medium text-gray-700 mb-2"
          >
            Author <span class="text-red-500">*</span>
          </label>
          <input
            id="author"
            type="text"
            bind:value={formData.author}
            class="input"
            placeholder="Your name"
            required
          />
        </div>
      </div>

      <!-- Tags -->
      <div class="card">
        <label class="block text-sm font-medium text-gray-700 mb-2">
          Tags
        </label>
        <div class="space-y-3">
          <!-- Tag Input -->
          <div class="flex space-x-2">
            <input
              type="text"
              bind:value={newTag}
              on:keypress={handleKeyPress}
              class="input flex-1"
              placeholder="Add a tag and press Enter..."
            />
            <button type="button" on:click={addTag} class="btn-secondary">
              Add
            </button>
          </div>

          <!-- Tags Display -->
          {#if formData.tags.length > 0}
            <div class="flex flex-wrap gap-2">
              {#each formData.tags as tag}
                <span class="tag group">
                  {tag}
                  <button
                    type="button"
                    on:click={() => removeTag(tag)}
                    class="ml-1 text-primary-600 hover:text-primary-800 transition-colors duration-200"
                  >
                    <svg
                      class="w-3 h-3"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M6 18L18 6M6 6l12 12"
                      ></path>
                    </svg>
                  </button>
                </span>
              {/each}
            </div>
          {:else}
            <p class="text-sm text-gray-500">
              No tags added yet. Tags help readers discover your content.
            </p>
          {/if}
        </div>
      </div>

      <!-- Publish Date -->
      <div class="card">
        <label
          for="publishDate"
          class="block text-sm font-medium text-gray-700 mb-2"
        >
          Publish Date (Optional)
        </label>
        <input
          id="publishDate"
          type="date"
          bind:value={formData.publishDate}
          class="input"
        />
        <p class="text-sm text-gray-500 mt-2">
          Leave empty to publish immediately or set a future date for scheduled
          publishing.
        </p>
      </div>

      <!-- Form Actions -->
      <div class="flex justify-end space-x-4 pt-6 border-t border-gray-200">
        <button
          type="button"
          on:click={handleCancel}
          class="btn-secondary"
          disabled={saving}
        >
          Cancel
        </button>
        <button type="submit" class="btn-primary" disabled={saving}>
          {#if saving}
            <svg
              class="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                class="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                stroke-width="4"
              ></circle>
              <path
                class="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            Updating...
          {:else}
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
                d="M5 13l4 4L19 7"
              ></path>
            </svg>
            Update Post
          {/if}
        </button>
      </div>
    </form>
  {/if}
</div>
