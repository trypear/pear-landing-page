export const posts = [
  {
    title: "Introducing Cortex Creator (Beta)!",
    author: "Cortex Team",
    date: "2025-05-10",
    excerpt:
      "Turn your ideas into reality with Cortex V2! Create production-ready web applications with expert templates and best practices. From idea to deployment, Cortex Creator handles it all.",
    thumbnail: "/images/blog/pearai_v1.8.png",
    tags: ["creator", "beta", "launch", "webapp"],
    url: "/blog/introducing-pearai-creator",
    content: `<div
  class="mx-auto max-w-4xl space-y-8 px-4 py-8 text-gray-800 dark:text-gray-200 sm:px-6 lg:px-8"
>
  <p class="text-base font-light leading-relaxed sm:text-lg md:text-xl mb-4">
    You can now turn your ideas into creation within Cortex V2! Cortex focuses on starting you out the right way, with templates made with strong foundations and best practices.
  </p>

  <p class="text-base font-light leading-relaxed sm:text-lg md:text-xl mb-4">
      This is currently available in Beta, which you can download at <a href="https://cortex.dev/beta">https://cortex.dev/beta</a>
  </p>


  <p class="text-base sm:text-lg mb-4">
    We're starting with webapps, and here's how it works!
  </p>

  <h2 class="mb-4 mt-8 text-2xl font-bold text-primary-600 dark:text-primary-400 sm:mb-6 sm:mt-12 sm:text-3xl">
    How Cortex Creator Works
  </h2>

  <ol class="ml-4 list-decimal space-y-8 text-base sm:ml-6 sm:text-lg">
    <li class="pl-2">
      <h3 class="mb-2 text-xl font-bold text-primary-600 dark:text-primary-400 sm:mb-4 sm:text-2xl">
        Share Your Vision
      </h3>
      <p class="mt-2 mb-4">
        Type in your idea that you want to build. This can be anything, such as:
      </p>
      <ul class="list-disc pl-6 space-y-2">
        <li>An admin dashboard for your busy life</li>
        <li>A new business idea you have</li>
        <li>A fun game for you and your friends!</li>
      </ul>
    </li>

    <li class="pl-2">
      <h3 class="mb-2 text-xl font-bold text-primary-600 dark:text-primary-400 sm:mb-4 sm:text-2xl">
        Start with Expert Templates
      </h3>
      <p class="mt-2 mb-4">
        First, Cortex Creator will use Cortex Templates to start you off. Most other 0 to 1 tools merely make frontend toys, but Cortex starts you off with templates that experts use for production level apps! Cortex ensures that your projects are built to grow and scale.
      </p>
    </li>

    <li class="pl-2">
      <h3 class="mb-2 text-xl font-bold text-primary-600 dark:text-primary-400 sm:mb-4 sm:text-2xl">
        Create a Beautiful Frontend
      </h3>
      <p class="mt-2 mb-4">
        Cortex Creator will design and implement a beautiful, responsive frontend for your application, following modern design principles and best practices.
      </p>
    </li>

    <li class="pl-2">
      <h3 class="mb-2 text-xl font-bold text-primary-600 dark:text-primary-400 sm:mb-4 sm:text-2xl">
        Implement Backend Functionality
      </h3>
      <p class="mt-2 mb-4">
        After this, Cortex Creator will complete the backend functionality of your app. This uses:
      </p>
      <ul class="list-disc pl-6 space-y-2">
        <li>Cortex Database for data storage</li>
        <li>Cortex Authentication for user management</li>
        <li>Production-ready security practices</li>
      </ul>
      <p class="mt-4 text-sm italic">
        Note: As these features are still in beta, you may need to set up some configuration. Check out our
        <a href="/blog/how-to-setup-pearai-database" class="text-blue-600 hover:underline dark:text-blue-400">
          database setup guide
        </a>
        for more details.
      </p>
    </li>

    <li class="pl-2">
      <h3 class="mb-2 text-xl font-bold text-primary-600 dark:text-primary-400 sm:mb-4 sm:text-2xl">
        Connect Frontend and Backend
      </h3>
      <p class="mt-2 mb-4">
        Cortex Creator seamlessly integrates your frontend and backend, ensuring smooth data flow and optimal performance.
      </p>
    </li>

    <li class="pl-2">
      <h3 class="mb-2 text-xl font-bold text-primary-600 dark:text-primary-400 sm:mb-4 sm:text-2xl">
        Deploy Your App
      </h3>
      <p class="mt-2 mb-4">
        Finally, Cortex Creator uses Cortex Deploy, powered by Netlify, to launch your app so you can share it with anyone!
      </p>
    </li>
  </ol>

  <h2 class="mb-4 mt-8 text-2xl font-bold text-primary-600 dark:text-primary-400 sm:mb-6 sm:mt-12 sm:text-3xl">
    Try it Today!
  </h2>

  <p class="text-base sm:text-lg mb-6">
    Cortex Creator is now available in beta. Experience the future of web development where your ideas transform into production-ready applications with just a few clicks.
  </p>

  <div class="my-6 rounded-r-lg border-l-4 border-blue-500 bg-blue-100 p-4 text-blue-800 dark:bg-blue-900 dark:text-blue-200 sm:my-8 sm:p-6">
    <p class="mb-2 text-base font-bold sm:text-lg">Beta Note:</p>
    <p class="text-sm sm:text-base">
      As Cortex Creator is in beta, we're continuously improving and adding new features. Your feedback helps us make it even better!
    </p>
  </div>
</div>`,
  },
  {
    title: "How To Setup Cortex Database (Beta)",
    author: "Cortex Team",
    date: "2025-05-10",
    excerpt:
      "A step-by-step guide to setting up your database for Cortex projects using Neon, a popular database provider.",
    thumbnail: "/images/blog/pearai_v1.8.png",
    tags: ["database", "setup", "neon", "beta"],
    url: "/blog/how-to-setup-pearai-database",
    content: `<div
  class="mx-auto max-w-4xl space-y-8 px-4 py-8 text-gray-800 dark:text-gray-200 sm:px-6 lg:px-8"
>
  <p class="text-base font-light leading-relaxed sm:text-lg md:text-xl mb-4">
    Welcome! You are likely using Cortex Creator to make a project, and are connecting the backend. To store data, all you need is to add your database URL and Cortex Database will take care of the rest! Currently, the process is a bit manual due to the nature of the Beta - we are working on making this process more seamless in the near future.
  </p>

  <p class="text-base sm:text-lg mb-4">
    Cortex recommends you use Neon for this, so here's how to get your database URL:
  </p>

  <ol class="ml-4 list-decimal space-y-8 text-base sm:ml-6 sm:text-lg">
    <li class="pl-2">
      <h3 class="mb-2 text-xl font-bold text-primary-600 dark:text-primary-400 sm:mb-4 sm:text-2xl">
        Create a Neon Account
      </h3>
      <p class="mt-2 mb-4">
        Create an account with Neon, a popular database provider by visiting
        <a href="https://console.neon.tech" class="font-medium text-blue-600 hover:underline dark:text-blue-400">
          https://console.neon.tech
        </a>.
      </p>
      <figure class="my-6 sm:my-8">
        <img
          src="/images/blog/neon-signup.png"
          alt="Create Neon Account"
          class="w-full rounded-xl shadow-lg"
        />
      </figure>
    </li>

    <li class="pl-2">
      <h3 class="mb-2 text-xl font-bold text-primary-600 dark:text-primary-400 sm:mb-4 sm:text-2xl">
        Create a New Project
      </h3>
      <p class="mt-2 mb-4">
        Create a new project using the free tier option.
      </p>
      <figure class="my-6 sm:my-8">
        <img
          src="/images/blog/neon-create-project.png"
          alt="Create New Project"
          class="w-full rounded-xl shadow-lg"
        />
      </figure>
    </li>

    <li class="pl-2">
      <h3 class="mb-2 text-xl font-bold text-primary-600 dark:text-primary-400 sm:mb-4 sm:text-2xl">
        Get Your Connection String
      </h3>
      <p class="mt-2 mb-4">
        Click "Connect" to view your database connection details and copy the connection string provided by Neon.
      </p>
      <figure class="my-6 sm:my-8">
        <img
          src="/images/blog/neon-connect.png"
          alt="Copy Connection String"
          class="w-full rounded-xl shadow-lg"
        />
      </figure>
    </li>

    <li class="pl-2">
      <h3 class="mb-2 text-xl font-bold text-primary-600 dark:text-primary-400 sm:mb-4 sm:text-2xl">
        Configure Your Project
      </h3>
      <p class="mt-2 mb-4">
        Paste the connection string as the "DATABASE_URL" variable in your .env file. If you don't have an .env file yet, create one and copy the contents of .env.example into it. Make sure to save the file.
      </p>
      <figure class="my-6 sm:my-8">
        <img
          src="/images/blog/pearai-env-config.png"
          alt="Configure ENV File"
          class="w-full rounded-xl shadow-lg"
        />
      </figure>
    </li>

    <li class="pl-2">
      <h3 class="mb-2 text-xl font-bold text-primary-600 dark:text-primary-400 sm:mb-4 sm:text-2xl">
        All Done!
      </h3>
      <p class="mt-2 mb-4">
        Cortex Creator will now use this database for your project!
      </p>
    </li>
  </ol>

  <div class="my-6 rounded-r-lg border-l-4 border-blue-500 bg-blue-100 p-4 text-blue-800 dark:bg-blue-900 dark:text-blue-200 sm:my-8 sm:p-6">
    <p class="mb-2 text-base font-bold sm:text-lg">Note:</p>
    <p class="text-sm sm:text-base">
      You may need to reset this database or create new ones if you intend to make new projects.
    </p>
  </div>
</div>`,
  },
  {
    title: "How We Designed Our Servers at Cortex",
    author: "Nang",
    date: "2024-09-1",
    excerpt:
      "I spent the last 2 months working on Cortex, an Open Sourced AI-Powered Code Editor. It is like having an expert on your codebase right next to you. We achieve this with Retrieval Augmented Generation. This is my new startup after finishing my B.S. & M.S from Carnegie Mellon and working for 1.5 years in High Frequency Trading as a Software Engineer. This is exactly how we designed our server.",
    thumbnail: "/images/blog/pearai-server-option.png",
    tags: ["server", "server design", "pearai server"],
    url: "/blog/how-we-designed-our-servers-end-to-end-for-pearai",
    content: `<div
  class="mx-auto max-w-4xl space-y-8 px-4 py-8 text-gray-800 dark:text-gray-200 sm:px-6 lg:px-8"
>
  <p class="text-base font-light leading-relaxed sm:text-lg md:text-xl mb-4">
    I spent the last 2 months working on Cortex, an Open Source AI-Powered Code
    Editor. It's like having an expert on your codebase right next to you. We
    achieve this with Retrieval Augmented Generation. This is my new startup
    after finishing my B.S. & M.S from Carnegie Mellon and working for 1.5 years
    in High Frequency Trading as a Software Engineer. Here's exactly how we
    designed our server.
  </p>

  <figure class="my-8 sm:my-12">
    <img
      src="/images/blog/pear-hanging-from-branch.png"
      alt="Pear hanging from branch"
      class="w-full rounded-xl shadow-lg"
    />
    <figcaption
      class="mt-4 text-center text-sm italic text-gray-600 dark:text-gray-400"
    >
      Cortex: An AI-Powered Code Editor
    </figcaption>
  </figure>

  <p class="text-base sm:text-lg my-4">
    We are launching our product next week, and we needed to build out our
    server this last month. As we're building fully in public, here's exactly
    how we did it. Hopefully, this helps you design a server with scalability,
    resilience, and security in mind.
  </p>

  <figure class="my-8 sm:my-12">
    <img
      src="/images/blog/pearai-server-option.png"
      alt="Cortex Server Options"
      class="w-full rounded-xl shadow-lg"
    />
    <figcaption
      class="mt-4 text-center text-sm italic text-gray-600 dark:text-gray-400"
    >
      Cortex Server Architecture Options
    </figcaption>
  </figure>

  <h2
    class="mb-4 mt-8 text-2xl font-bold text-primary-600 dark:text-primary-400 sm:mb-6 sm:mt-12 sm:text-3xl"
  >
    What's this server for?
  </h2>

  <p class="mb-4 text-base sm:text-lg">
    Cortex offers two different services for LLM:
  </p>

  <ol
    class="ml-4 list-inside list-decimal space-y-4 text-base sm:ml-6 sm:text-lg"
  >
    <li class="pl-2">
      <span class="font-semibold">Use Cortex's hosted server:</span> Pay
      subscription for unlimited usage. Underlying LLM is abstracted for
      convenience and latest AI technology.
    </li>
    <li class="pl-2">
      <span class="font-semibold">Use API key:</span> Users self-manage and pay
      per token to the LLM Provider. On Cortex's side, this is open source and
      fully transparent. Users can also use their own local LLM.
    </li>
  </ol>

  <h2
    class="mb-4 mt-8 text-2xl font-bold text-primary-600 dark:text-primary-400 sm:mb-6 sm:mt-12 sm:text-3xl"
  >
    Our Server Functionalities
  </h2>

  <ul class="ml-4 grid grid-cols-2 gap-2 text-base sm:ml-6 sm:gap-4 sm:text-lg">
    <li class="pl-2">1. Authentication</li>
    <li class="pl-2">2. Database</li>
    <li class="pl-2">3. Proxying</li>
    <li class="pl-2">4. Observability</li>
    <li class="pl-2">5. Payment</li>
    <li class="pl-2">6. Deployment</li>
  </ul>

  <h2
    class="mb-4 mt-8 text-2xl font-bold text-primary-600 dark:text-primary-400 sm:mb-6 sm:mt-12 sm:text-3xl"
  >
    0. Never Start From Scratch
  </h2>

  <p class="text-base sm:text-lg">
    I'm a big fan of creating my own templates and never starting from scratch
    again. I open source all of these, and you can find the Flask API Template I
    made/used for this project here:
    <a
      href="https://github.com/nathan-149/flask-backend-api-template"
      class="font-medium text-blue-600 hover:underline dark:text-blue-400"
      >Flask Backend API Template</a
    >
  </p>

  <div
    class="my-6 rounded-r-lg border-l-4 border-yellow-500 bg-yellow-100 p-4 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200 sm:my-8 sm:p-6"
  >
    <p class="mb-2 text-base font-bold sm:text-lg">Edit:</p>
    <p class="text-sm sm:text-base">
      DON'T USE FLASK, USE FASTAPI FOR ASYNC CAPABILITIES
    </p>
  </div>

  <h2
    class="mb-4 mt-8 text-2xl font-bold text-primary-600 dark:text-primary-400 sm:mb-6 sm:mt-12 sm:text-3xl"
  >
    1. Authentication
  </h2>

  <p class="mb-4 text-base sm:mb-6 sm:text-lg">
    We needed sign-up and sign-in functionality, as well as JWT tokens for each
    user. For this, we used Supabase, which handles authentication of users.
    This is how we are doing this:
  </p>

  <figure class="my-8 sm:my-12">
    <img
      src="/images/blog/pearai-authentication-flow.png"
      alt="Cortex Authentication Flow"
      class="w-full rounded-xl shadow-lg"
    />
    <figcaption
      class="mt-4 text-center text-sm italic text-gray-600 dark:text-gray-400"
    >
      Cortex Authentication Flow
    </figcaption>
  </figure>

  <div
    class="my-6 rounded-r-lg border-l-4 border-yellow-500 bg-yellow-100 p-4 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200 sm:my-8 sm:p-6"
  >
    <p class="mb-2 text-base font-bold sm:text-lg">Edit:</p>
    <p class="text-sm sm:text-base">DON'T USE SUPABASE, USE AUTH0</p>
  </div>
  <!-- Continue with the rest of the sections (2. Database, 3. Proxying, etc.) in a similar fashion -->

  <h2
    class="mb-4 mt-8 text-2xl font-bold text-primary-600 dark:text-primary-400 sm:mb-6 sm:mt-12 sm:text-3xl"
  >
    Summary
  </h2>

  <p class="mb-4 text-base sm:text-lg">
    In summary, this is the stack that we used and I would recommend:
  </p>

  <ul
    class="list-inside list-disc space-y-2 rounded-lg bg-gray-100 p-4 text-base text-foreground  sm:ml-6 sm:p-6 sm:text-lg"
  >
    <li class="pl-2 ml-2">
      Primary language: <span class="font-semibold">Python</span>
    </li>
    <li class="pl-2 ml-2">
      API Framework: <span class="font-semibold">Flask</span>
    </li>
    <li class="pl-2 ml-2">
      Authentication: <span class="font-semibold">Supabase</span>
    </li>
    <li class="pl-2 ml-2">Payment: <span class="font-semibold">Stripe</span></li>
    <li class="pl-2 ml-2">
      Database: <span class="font-semibold">Redis + Supabase (pSQL)</span>
    </li>
    <li class="pl-2 ml-2">
      Observability: <span class="font-semibold">OpenTelemetry + Axiom</span>
    </li>
    <li class="pl-2 ml-2">
      Deployment: <span class="font-semibold">DigitalOcean</span>
    </li>
  </ul>

  <p class="mt-6 text-base sm:mt-8 sm:text-lg">
    Hopefully this was helpful to someone. Cortex is open source, so please
    help us out by starring the repo here:
    <a
      href="https://github.com/Frankenstein-Labs/cortex-code"
      class="font-medium text-blue-600 hover:underline dark:text-blue-400"
      >Cortex GitHub Repo</a
    >, and consider contributing! If you'd like to use the app, join the wait
    list here
    <a
      href="https://cortex.dev/"
      class="font-medium text-blue-600 hover:underline dark:text-blue-400"
      >https://cortex.dev/</a
    >. We're launching next week to our first batch of users!
  </p>

  <p class="mt-4 text-base sm:mt-6 sm:text-lg">
    Also, feel free to check out my YouTube series on this, as I am documenting
    the entire startup journey with my cofounder
    <a
      href="https://youtube.com/@FryingPan"
      class="font-medium text-blue-600 hover:underline dark:text-blue-400"
      >FryingPan</a
    >.
    <a
      href="https://youtube.com/nang88"
      class="font-medium text-blue-600 hover:underline dark:text-blue-400"
      >https://youtube.com/nang88</a
    >. Thanks!
  </p>
</div>
`,
  },
  {
    title: "Setting Up Auto-Complete On Cortex",
    date: "2024-08-31",
    excerpt:
      "Cortex supports tab autocomplete, and this is how to set this up. Tab autocomplete predicts / suggests what you would type next as you're coding!",
    thumbnail: "/images/blog/codestral.jpg",
    tags: ["autocomplete", "suggestions"],
    url: "/blog/setting-up-auto-complete-on-pearai",
    author: "Nang",
    content: `<div
  class="mx-auto max-w-4xl space-y-8 px-4 py-8 text-gray-800 dark:text-gray-200 sm:px-6 lg:px-8"
>
  <p class="text-base font-light leading-relaxed sm:text-lg md:text-xl">
    Cortex supports tab autocomplete, and this is how to set this up. Tab
    autocomplete predicts/suggests what you would type next as you're coding!
  </p>

  <p class="text-base sm:text-lg mb-4">This is the guide to do that:</p>

  <ol
    class="ml-4 list-outside list-decimal space-y-8 text-base sm:ml-6 sm:text-lg"
  >
    <li class="pl-2">
      <h3
        class="mb-2 text-xl font-bold text-primary-600 dark:text-primary-400 sm:mb-4 sm:text-2xl"
      >
        Setup Codestral
      </h3>
      <p class="mt-2 mb-4">
        We recommend using Codestral, the leading model for code completion (or
        FIM — Fill In Middle). It's also open source! You'll need to obtain a
        Codestral API key from
        <a
          href="https://console.mistral.ai/"
          class="font-medium text-blue-600 hover:underline dark:text-blue-400"
          >Mistral API</a
        >.
      </p>
    </li>

    <li class="pl-2">
      <h3
        class="mb-2 text-xl font-bold text-primary-600 dark:text-primary-400 sm:mb-4 sm:text-2xl"
      >
        Add to Cortex config.json
      </h3>
      <p class="mb-4 mt-2">
        Fill in
        <code class="rounded bg-gray-200 px-2 py-1 dark:bg-gray-700"
          >YOUR_API_KEY</code
        >
        with your API key:
      </p>

      <div class="overflow-x-auto rounded-lg text-foreground bg-gray-100 p-4 ">
        <pre class="text-xs sm:text-sm "><code class="language-json">{ <
    "tabAutocompleteModel": {
      "title": "Codestral",
      "provider": "mistral",
      "model": "codestral-latest",
      "apiKey": "YOUR_API_KEY"
    }
  }</code></pre>
      </div>

      <figure class="my-6 sm:my-8">
        <img
          src="/images/blog/open-pearai-config.png"
          alt="Command Palette in Cortex (Cmd/Ctrl+Shift+P)"
          class="w-full rounded-xl shadow-lg"
        />
        <figcaption
          class="mt-2 text-center text-xs italic text-gray-600 dark:text-gray-400 sm:mt-4 sm:text-sm"
        >
          Command Palette in Cortex (Cmd/Ctrl+Shift+P)
        </figcaption>
      </figure>
    </li>

    <li class="pl-2">
      <h3
        class="mb-2 text-xl font-bold text-primary-600 dark:text-primary-400 sm:mb-4 sm:text-2xl"
      >
        Enjoy the development speed up with autocomplete!
      </h3>
      <p class="mt-2">
        Once you've set up the autocomplete, you'll notice a significant boost
        in your coding speed and efficiency. The AI-powered suggestions will
        help you write code faster and with fewer errors.
      </p>
    </li>
  </ol>

  <div
    class="my-6 rounded-r-lg border-l-4 border-blue-500 bg-blue-100 p-4 text-blue-800 dark:bg-blue-900 dark:text-blue-200 sm:my-8 sm:p-6"
  >
    <p class="mb-2 text-base font-bold sm:text-lg">Pro Tip:</p>
    <p class="text-sm sm:text-base">
      You can customize the autocomplete behavior in Cortex's settings.
      Experiment with different options to find the setup that works best for
      your coding style!
    </p>
  </div>

  <p class="mt-6 text-base sm:mt-8 sm:text-lg">
    Setting up autocomplete in Cortex is a game-changer for your development
    workflow. It combines the power of AI with your coding expertise, resulting
    in faster and more efficient coding sessions. Give it a try and experience
    the difference for yourself!
  </p>
</div>
`,
  },
  {
    title: "Enhancing Cortex with Anthropic's Claude 3.5",
    url: "/blog/enhancing-pearai-with-anthropic-claude-3-5",
    excerpt:
      "How we leveraged Claude 3.5 to improve code syntax and logic in our open source AI code editor, and the unique challenges we faced in implementation.",
    date: "2024-08-20",
    author: "Conor Quinlan",
    readingTime: "3 min",
    thumbnail: "/images/blog/claude.png",
    tags: ["AI", "Claude 3.5", "Cortex", "Code Editor"],
    content: `<article
  class="mx-auto max-w-4xl space-y-6 px-4 py-8 text-gray-800 dark:text-gray-200 sm:px-6 lg:px-8"
>
  <p class="text-base font-semibold leading-relaxed sm:text-lg md:text-xl">
    At Cortex, we're constantly striving to improve our open source AI code
    editor. Our latest advancement involves integrating Anthropic's Claude 3.5
    model to enhance code syntax and logic understanding when providing AI
    context to a user's codebase. This integration presented unique challenges
    and opportunities that we're excited to share with you.
  </p>

  <section class="space-y-4">
    <h2
      class="text-xl font-bold text-primary-600 dark:text-primary-400 sm:text-2xl"
    >
      Why Claude 3.5?
    </h2>
    <p class="text-sm sm:text-base">
      Claude 3.5 offers significant improvements in natural language
      understanding and code comprehension. By leveraging this model, we aimed
      to:
    </p>
    <ul class="list-disc space-y-2 pl-4 text-sm sm:pl-6 sm:text-base">
      <li>Enhance the accuracy of code suggestions and completions</li>
      <li>
        Improve the AI's understanding of complex code structures and logic
      </li>
      <li>
        Provide more context-aware responses to user queries about their
        codebase
      </li>
    </ul>
  </section>

  <section class="space-y-4">
    <h2
      class="text-xl font-bold text-primary-600 dark:text-primary-400 sm:text-2xl"
    >
      The Implementation Challenge
    </h2>
    <p class="text-sm sm:text-base">
      One of the main hurdles we faced was adapting our existing infrastructure
      to work with Claude 3.5. Unlike other LLMs we've used, such as OpenAI's
      models, Claude 3.5 required a different approach to prompt handling:
    </p>
    <ul class="list-disc space-y-2 pl-4 text-sm sm:pl-6 sm:text-base">
      <li>Our existing setup handled server prompts from the client-side</li>
      <li>
        Claude 3.5 needed server-side prompt handling for optimal performance
        and security
      </li>
      <li>
        This discrepancy required us to rethink our architecture for Anthropic
        integration specifically
      </li>
    </ul>
  </section>

  <section class="space-y-4">
    <h2
      class="text-xl font-bold text-primary-600 dark:text-primary-400 sm:text-2xl"
    >
      Our Solution
    </h2>
    <p class="text-sm sm:text-base">
      To address this challenge, we implemented a hybrid approach:
    </p>
    <ol class="list-decimal space-y-2 pl-4 text-sm sm:pl-6 sm:text-base">
      <li>
        We maintained our client-side handling for existing LLMs to ensure
        backwards compatibility
      </li>
      <li>
        For Claude 3.5, we developed a new server-side handler specifically for
        Anthropic API calls
      </li>
      <li>
        We created a routing mechanism to direct requests to the appropriate
        handler based on the selected AI model
      </li>
    </ol>
    <p class="mt-3 text-sm sm:text-base">
      This solution allowed us to leverage Claude 3.5's capabilities while
      maintaining support for our other AI models.
    </p>
  </section>

  <section class="space-y-4">
    <h2
      class="text-xl font-bold text-primary-600 dark:text-primary-400 sm:text-2xl"
    >
      Benefits of the Integration
    </h2>
    <p class="text-sm sm:text-base">
      The integration of Claude 3.5 has brought several improvements to Cortex:
    </p>
    <ul class="list-disc space-y-2 pl-4 text-sm sm:pl-6 sm:text-base">
      <li>More accurate and context-aware code suggestions</li>
      <li>
        Improved understanding of complex codebases, leading to better responses
        to user queries
      </li>
      <li>Enhanced ability to explain code logic and suggest optimizations</li>
      <li>
        Faster processing of large codebases due to Claude 3.5's efficient
        architecture
      </li>
    </ul>
  </section>

  <blockquote
    class="border-l-4 border-primary-500 pl-4 text-sm italic text-gray-700 dark:text-gray-300 sm:text-base"
  >
    "The integration of Claude 3.5 has significantly elevated Cortex's
    capabilities, allowing us to provide an even more powerful and intuitive
    coding experience for our users." - Nang, Cortex Founder
  </blockquote>

  <section class="space-y-4">
    <h3
      class="text-lg font-bold text-primary-600 dark:text-primary-400 sm:text-xl"
    >
      Looking Ahead
    </h3>
    <p class="text-sm sm:text-base">
      With Claude 3.5 successfully integrated, we're now focusing on:
    </p>
    <ul class="list-disc space-y-2 pl-4 text-sm sm:pl-6 sm:text-base">
      <li>
        Further optimizing the interaction between our editor and the Claude 3.5
        model
      </li>
      <li>
        Developing new features that leverage Claude 3.5's advanced language
        understanding
      </li>
      <li>
        Exploring ways to combine Claude 3.5 with other AI models for even
        better results
      </li>
    </ul>
  </section>

  <p class="mt-6 text-base font-semibold sm:text-lg">
    We're excited about the possibilities that Claude 3.5 brings to Cortex and
    look forward to continuing our journey of making AI-assisted coding more
    powerful and accessible. Stay tuned for more updates and features as we push
    the boundaries of what's possible in AI-powered code editing!
  </p>
</article>
`,
  },

  {
    title: "Install Cortex on Linux: Simple Guide for All Distros",
    url: "/blog/download-pearai-on-linux",
    excerpt:
      "An easy-to-follow guide for downloading and installing Cortex on a wide range of Linux distributions, ensuring a smooth setup for both beginners and experienced users.",
    date: "2024-09-11",
    author: "Maximiliano Farfán",
    readingTime: "2 min",
    thumbnail: "/images/blog/linux.jpg",
    tags: ["Guide", "Cortex", "Linux"],
    content: `<article
  class="mx-auto max-w-4xl space-y-8 px-4 py-8 text-gray-800 dark:text-gray-200 sm:px-6 lg:px-8"
>
      <section class="space-y-4">
    <h2
      class="text-xl font-bold text-primary-600 dark:text-primary-400 sm:text-2xl"
    >
      Download Cortex on Linux
    </h2>
        <ol class="list-decimal space-y-4 pl-4 text-sm sm:pl-6 sm:text-base">
          <li>
            <strong>Check your CPU compatibility</strong>:
            <p class="my-4">
            If you're unsure whether your CPU supports AVX or AVX2 FMA, run the following command in your terminal:
            </p>
            <pre class="my-2 overflow-auto rounded bg-gray-100 text-foreground p-2 text-xs sm:text-sm md:text-base"><code class="language-bash">lscpu | grep -o -w 'avx\\|avx2\\|fma'</code></pre>
            <p class="my-4"> If your result is:</p>
            <pre class="my-2 overflow-x-auto rounded bg-gray-100 p-2 text-xs text-foreground sm:text-sm md:text-base"><code>avx avx2 fma</code></pre>
            <p class="my-4">
            or just <code>avx</code>, your CPU should be compatible with the Cortex app.
            </p>
          </li>
          <li>
            Download the Cortex installation file:
            <ul class="list-disc pl-5 my-4">
              <li>
                <strong>Cortex Linux Version (AVX/AVX2)</strong>:
                <a href="https://github.com/Frankenstein-Labs/cortex-code/releases/latest/download/Cortex-linux.tar.gz" class="break-words text-primary-500 underline dark:text-primary-400">Download Cortex (AVX)</a>
              </li>
            </ul>
          </li>
          <li>
            Extract the contents by running the following command:
        <pre
          class="my-4 overflow-x-auto rounded bg-gray-100 p-2 text-xs text-foreground sm:text-sm md:text-base"
        ><code>tar -xvf Cortex-linux.tar.gz</code></pre>
          </li>
          <li>
            Navigate to the extracted folder:
        <pre
          class="my-4 overflow-x-auto rounded bg-gray-100 p-2 text-xs text-foreground sm:text-sm md:text-base"
        ><code class="language-bash">cd Cortex/</code></pre>
          </li>
          <li>
            Run the installation script with superuser permissions:
        <pre
          class="my-4 overflow-x-auto rounded bg-gray-100 p-2 text-xs text-foreground sm:text-sm md:text-base"
        ><code class="language-bash">bash pearai_manager.sh</code></pre>
          </li>
          <li>
            Select your desired option:
            <pre
          class="my-4 overflow-x-auto rounded bg-gray-100 p-2 text-xs text-foreground sm:text-sm md:text-base"
        ><code class="language-bash">1. Install Cortex
2. Uninstall Cortex
3. Exit</code></pre>
          </li>
          <li>
        Add the following alias to your
        <code class="rounded bg-gray-200 px-1 text-gray-800 dark:bg-gray-700 dark:text-gray-200">~/.bashrc</code>
        or
        <code class="rounded bg-gray-200 px-1 text-gray-800 dark:bg-gray-700 dark:text-gray-200">~/.zshrc</code>
        to run Cortex from any directory:
        <pre
          class="my-4 overflow-x-auto rounded bg-gray-100 p-2 text-xs text-foreground sm:text-sm md:text-base"
        ><code class="language-bash">alias pearai='Cortex'</code></pre>
        After adding the alias, run
        <code class="rounded bg-gray-200 px-1 text-gray-800 dark:bg-gray-700 dark:text-gray-200"
          >source ~/.bashrc</code
        >
        or
        <code class="rounded bg-gray-200 px-1 text-gray-800 dark:bg-gray-700 dark:text-gray-200"
          >source ~/.zshrc</code
        >
        to apply the changes.
          </li>
        </ol>
      </section>

      <section class="mt-8 space-y-4">
    <h2
      class="text-xl font-bold text-primary-600 dark:text-primary-400 sm:text-2xl"
    >
      Notes
    </h2>
        <p class="text-sm sm:text-base">
      Once the installation is complete, Cortex will be ready to use! If you
      have any questions or run into issues, feel free to join our community and
      get support through our official
      <a
        href="https://discord.gg/7QMraJUsQt"
        class="text-primary-500 underline dark:text-primary-400"
        >Discord server</a
      >.
        </p>
        <p class="mt-4 text-sm sm:text-base">
      This installation method has been tested on multiple Linux distributions,
      including Arch Linux, Ubuntu 24, Ubuntu 22, Fedora 40 and NixOS. It was compiled using GCC
      10, so most distributions with this or newer version should be able to
      run Cortex without any issues.
        </p>
                <p class="mt-4 text-sm sm:text-base">
     Note that Cortex Linux is packaged and distributed by the open source community. Please report any issues to the <a href="https://github.com/Frankenstein-Labs/cortex-code/issues" class="text-primary-500 underline dark:text-primary-400">GitHub repository</a>.
        </p>
      </section>

      <p class="mt-8 text-base font-semibold sm:text-lg">
    We're thrilled to bring Cortex to the Linux community, stay tuned for more
    exciting updates and features on the horizon!
      </p>
</article>
`,
  },

  {
    title: "How to use GPT o1-mini and o1-preview in Cortex",
    url: "/blog/gpt-o1",
    excerpt:
      "Learn how to integrate and effectively use GPT o1-mini and o1-preview models in Cortex, along with important considerations for optimal usage.",
    date: "2024-09-15",
    author: "Cortex Team",
    readingTime: "3 min",
    thumbnail: "/images/blog/o1-doc-thumbnail.webp",
    tags: ["Guide", "Cortex", "GPT", "OpenAI", "o1-mini", "o1-preview"],
    content: `<article
  class="mx-auto max-w-4xl space-y-8 px-4 py-8 text-gray-800 dark:text-gray-200 sm:px-6 lg:px-8"
>
  <section class="space-y-6">
    <h2
      class="text-xl font-bold text-primary-600 dark:text-primary-400 sm:text-2xl"
    >
      Adding GPT o1-mini and o1-preview to Cortex
    </h2>
    <ol class="list-decimal space-y-4 pl-4 text-sm sm:pl-6 sm:text-base">
      <li>
        Open your
        <code class="rounded bg-gray-200 px-1 dark:bg-gray-700"
          >config.json</code
        >
        file in Cortex through the command palette (<kbd
          class="rounded bg-gray-300 px-1 text-xs dark:bg-gray-600 sm:text-sm"
          >Ctrl/Cmd+Shift+P</kbd
        >).
      </li>
      <li>
        Add the following entries to the "models" array of your config and save
        the file (see example picture below):
       <pre
          class="my-4 overflow-x-auto rounded bg-gray-100 p-2 text-xs text-foreground sm:text-sm md:text-base"
        ><code class="language-bash">{
    "model": "o1-mini",
    "title": "GPTo1 Mini (Cortex)",
    "provider": "pearai_server",
    "isDefault": true
  },
  {
    "model": "o1-preview",
    "title": "GPTo1 Preview (Cortex)",
    "provider": "pearai_server",
    "isDefault": true
  }</code></pre>
      </li>
      <li class="font-semibold">Example</li>
    </ol>
    <figure class="mt-4">
      <img
        src="/images/blog/o1config-doc.png"
        alt="Command Palette in Cortex (Cmd/Ctrl+Shift+P)"
        class="w-full rounded-xl shadow-lg"
      />
      <figcaption
        class="mt-2 text-center text-xs text-gray-600 dark:text-gray-400 sm:text-sm"
      >
        Config.json example with o1 models added
      </figcaption>
    </figure>
  </section>

  <section class="space-y-4">
    <h2
      class="text-xl my-4 font-bold text-primary-600 dark:text-primary-400 sm:text-2xl"
    >
      Usage Considerations
    </h2>
    <ul class="list-disc space-y-2 pl-4 text-sm sm:pl-6 sm:text-base">
      <li>
        Rate limits provided by OpenAI for these o1 models are currently lower
        compared to other options. For most tasks, it's still recommended to use
        Claude or GPT4o instead of o1 models due to these limitations.
      </li>
      <li>
        When choosing between o1 models, prefer o1-mini over o1-preview. It will
        use fewer of your credits while providing similar performance.
      </li>
      <li>
        Due to current rate limits, only annual subscribers of Cortex can use o1
        models. We'll open it up to all subscribers soon!
      </li>
    </ul>
  </section>
</article>
`,
  },
  {
    title:
      "New Leetcode Feature in Cortex - Supercharge Your Interview Prep With AI",
    url: "/blog/introducing-leetcode-feature",
    excerpt:
      "Improve your coding skills and interview readiness with Cortex's LeetCode integration. A practical tool for efficient technical interview preparation.",
    date: "2024-09-15",
    author: "Nang, Mohammed Abdelaziz",
    readingTime: "4 min",
    thumbnail: "/images/leetcode.png",
    tags: [
      "leetcode",
      "interview preparation",
      "coding challenges",
      "job hunting",
      "swe jobs",
    ],
    content: `<article class="mx-auto max-w-4xl space-y-8 px-4 py-8 text-gray-800 dark:text-gray-200 sm:px-6 lg:px-8">
      <section class="space-y-6 mb-4">
        <h2 class="text-xl font-bold text-primary-600 dark:text-primary-400 sm:text-2xl">
          A Practical Tool for Interview Readiness
        </h2>
        <p>
          At Cortex, we're always looking for ways to support developers in their professional growth. Today, we're introducing our latest feature: the LeetCode Slash Command. This integration brings LeetCode problems directly into your Cortex workspace, offering a streamlined approach to technical interview preparation.
        </p>
        <p>
          The LeetCode Slash Command is designed to complement your existing interview preparation routine. By providing easy access to LeetCode problems within Cortex, it helps you practice more efficiently and consistently.
        </p>
      </section>

      <section class="space-y-6">
        <h2 class="text-xl font-bold text-primary-600 dark:text-primary-400 sm:text-2xl">
          How It Works
        </h2>
        <p>Using the LeetCode Slash Command is straightforward:</p>
        <ol class="list-decimal space-y-4 pl-4 text-sm sm:pl-6 sm:text-base">
          <li>
            <strong>Coding LeetCode Problems in Cortex</strong>: You can now solve LeetCode problems directly in Cortex. Create a new file for your solution and start coding as you would in a real interview setting.
          </li>
          <li>
            <strong>Cortex LeetCode Command</strong>:
            Type into the Cortex chatbox:
            <br /><br />
            <code class="rounded bg-gray-200 px-1 dark:bg-gray-700">/leetcode [LINK_TO_LEETCODE_PROBLEM] @[YOUR_SOLUTION_FILE]</code>
            <br /><br />
            This command kicks off your practice / learning process!
          </li>

          <li>
            <strong>Get Helpful Guidance</strong>: As you work on the problem, Cortex provides suggestions and hints, similar to what you might experience in an actual interview setting. This helps you improve your problem-solving skills and learn best practices.
          </li>
        </ol>
      </section>

      <section class="space-y-6">
        <h2 class="text-xl mt-4 font-bold text-primary-600 dark:text-primary-400 sm:text-2xl">
          Features to Support Your Preparation
        </h2>
        <p>The LeetCode Slash Command includes several useful features:</p>
        <ul class="list-disc space-y-2 pl-4 text-sm sm:pl-6 sm:text-base">
          <li><strong>Problem Analysis</strong>: Get insights into potential approaches that you may not have considered.</li>
          <li><strong>Hint System</strong>: Receive gradual hints if you're stuck, encouraging independent problem-solving.</li>
          <li><strong>Code Review</strong>: Get feedback on your solution's efficiency and style.</li>
          <li><strong>Interview-Focused Approach</strong>: By emphasizing the thought process, it prepares you to articulate your strategies during actual interviews.</li>
        </ul>
        <p>
          This approach not only helps you prepare for interviews but also enhances your overall coding proficiency and problem-solving skills, making you a more adaptable and confident developer in your day-to-day work.
        </p>
      </section>


      <section class="space-y-6">
        <h2 class="text-xl font-bold text-primary-600 dark:text-primary-400 sm:text-2xl mt-4">
          A Useful Addition to Your Prep Toolkit
        </h2>
        <p>
          The LeetCode Slash Command is a practical feature aimed at making your interview preparation more convenient and effective. It's not a magic solution, but rather a helpful tool in your overall preparation strategy.
        </p>
        <p>
          We hope this new feature proves useful in your coding practice and interview preparation. Remember, consistent practice and a solid understanding of fundamental concepts are key to interview success.
        </p>
        <p>
          Start incorporating the LeetCode Slash Command into your preparation routine, and let us know how it works for you. We're always open to feedback and suggestions for improvement.
        </p>
      </section>
    </article>`,
  },
  {
    title: "How to setup WSL in Cortex",
    url: "/blog/wsl-setup",
    excerpt:
      "Easy step by step guide to setup WSL in Cortex, and get started with AI-powered coding in WSL.",
    date: "2024-09-19",
    author: "Himanshu and LaansDole",
    readingTime: "30 seconds",
    thumbnail: "/images/blog/wsl-blog.png",
    tags: ["Guide", "WSL", "Linux", "Ubuntu", "Windows Subsystem for Linux"],
    content: `<article
  class="mx-auto max-w-4xl space-y-8 px-4 py-8 text-gray-800 dark:text-gray-200 sm:px-6 lg:px-8"
>
  <section class="space-y-6">
    <h2
      class="text-xl font-bold text-primary-600 dark:text-primary-400 sm:text-2xl"
    >
      Step 1 - Install Microsoft WSL extension
    </h2>
    <figure class="mt-4">
      <img
        src="/images/blog/wsl-blog-extension.png"
        alt="Install Microsoft WSL extension from marketplace"
        class="rounded-xl shadow-lg object-cover w-full"
      />
    </figure>
  </section>

  <section class="space-y-6 mt-4">
    <h2
      class="text-xl font-bold text-primary-600 dark:text-primary-400 sm:text-2xl"
    >
      Step 2 - Change end of line sequence
    </h2>
    <figure class="mt-4">
      <img
        src="/images/blog/wsl-blog-eol-sequence.png"
        alt="Change End of Line Sequence in Cortex"
        class="rounded-xl shadow-lg object-cover w-full"
      />
    </figure>
    <p class="mt-4">
      In Cortex, click on the Search Bar at the top of the app and enter
      <code>&gt;Change End of Line Sequence</code>. Choose <strong>LF</strong> to sucessfully run the next step.
    </p>
  </section>

  <section class="space-y-6 mt-4">
    <h2
      class="text-xl font-bold text-primary-600 dark:text-primary-400 sm:text-2xl"
    >
      Step 3 - Run 'Patch WSL' from command palette
    </h2>
    <figure class="mt-4">
      <img
        src="/images/blog/wsl-blog-patch.png"
        alt="Run 'Patch WSL' from command palette"
        class="rounded-xl shadow-lg object-cover w-full"
      />
    </figure>
  </section>

  <section class="space-y-6 mt-4">
    <h2
      class="text-xl font-bold text-primary-600 dark:text-primary-400 sm:text-2xl"
    >
      Step 4 - Selecting Ubuntu (WSL) in terminal dropdown
    </h2>
    <figure class="mt-4">
      <img
        src="/images/blog/wsl-blog-terminal.png"
        alt="Selecting Ubuntu (WSL) in terminal dropdown"
        class="rounded-xl shadow-lg object-cover w-full"
      />
    </figure>
    <p class="mt-4">
      In the terminal dropdown menu, select <strong>Ubuntu (WSL)</strong> to open the WSL
      terminal. This provides a Linux-based environment within your current setup,
      allowing you to run Linux commands and scripts.
    </p>
  </section>
</article>
`,
  },
  {
    title: "Why Open Source Matters for AI Code Editors",
    url: "/blog/why-open-source",
    excerpt:
      "Discover why open source is crucial for AI code editors and how Cortex leverages this approach to create a superior product with a thriving community.",
    date: "2024-09-26",
    author: "Cortex Team",
    readingTime: "3 minutes",
    thumbnail: "/images/blog/blog-default.png",
    tags: ["Open Source"],
    content: `<article
    class="mx-auto max-w-4xl space-y-8 px-4 py-8 text-gray-800 dark:text-gray-200 sm:px-6 lg:px-8"
  >
    <section class="space-y-6">
      <h2
        class="text-xl font-bold text-primary-600 dark:text-primary-400 sm:text-2xl"
      >
        Some Key Differentiators For The Future Of AI Code Editors
      </h2>
      <p>
        In the world of AI-powered code editors, the playing field for AI models is surprisingly level. Most editors simply use the best available models on the market, which are all improving everyday. This means that the real distinguishing factors lie elsewhere:
      </p>
      <ul class="list-disc pl-6">
        <li>User Interface and User Experience Extensibility
          <p class="text-gray-600 text-base mb-4">Open source allows for community-driven UI/UX improvements; with an extremely tight user feedback loop, we know exactly what you want. Code editors are uniquely suited for open source development because the developers themselves are users of the product! <br/><br/> This almost means that for our Cortex Inventory, where we integrate the best AI tools on the market within Cortex, other contributors can suggest AI tools to integrate on their own.</p>
        </li>
        <li>Trust and Transparency
          <p class="text-gray-600 text-base mb-4">With open source, the codebase is visible to all, fostering trust through transparency and allowing for independent security audits.</p>
        </li>
        <li>Community Support
          <p class="text-base text-gray-600 mt-1 mb-4">Open source projects benefit from a global community of developers, leading to faster bug fixes, feature requests, and overall product improvement. For example, during our launch, we had no Linux version, but many people who only use Linux wanted to use Cortex. Someone from our community (s/o to Max!) single-handedly developed a Linux distribution, which is now available today for everyone to use.</p>
        </li>
        <li>Distribution
          <p class="text-base text-gray-600 mt-1 mb-4">Due to the underlying models being similar between products, the team with the coolest and strongest community will be the most popular.</p>
        </li>
      </ul>
      <p>
        These factors align perfectly with the principles of open source software, making it an ideal approach for AI code editors.
      </p>
    </section>

    <section class="space-y-4">
      <h2
        class="text-xl mt-4 font-bold text-primary-600 dark:text-primary-400 sm:text-2xl"
      >
        Why Us: Cortex's Thriving Open Source Community
      </h2>
      <p>
        Cortex stands out with one of the most active open source community among AI code editors. Unlike many open source projects that rely on just one or two contributors, Cortex boasts an impressive statistic after only 4 month of development (as of the date of this blog):
      </p>
      <figure class="mt-4">
        <figcaption class="text-center text-sm mt-2">Around 40% of contributions of the Cortex project are made by the communtiy.</figcaption>
      </figure>
      <p>
        This <a href="https://github.com/Frankenstein-Labs/cortex-code" target="_blank">diverse contribution</a> spans across our landing page, server, app, designs, and general ideation, driving our rapid development cycle (the statistic does not include contributions of the people of the underlying forks!).
      </p>
    </section>

    <section class="space-y-4">
      <h2
        class="text-xl font-bold text-primary-600 dark:text-primary-400 sm:text-2xl mt-4"
      >
        Beyond Code: Open Source Founders
      </h2>
      <p>
        At Cortex, our commitment to openness extends beyond our codebase. As founders, we embrace an "open source" approach to our journey:
      </p>
      <ul class="list-disc pl-6">
        <li>We share our entire development process online</li>
        <li>Our YouTube channel documents our progress and insights</li>
        <li>We livestream our discussions, us coding the product, and engage with the community through Twitch livestreams</li>
      </ul>
      <p>
        This transparency and engagement form the foundation of our strong community right from the start.
      </p>
        <p class="mt-4">
          Follow our journey on:
          <br />
          YouTube: <a href="https://youtube.com/@nang88" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">@nang88</a>, <a href="https://youtube.com/@FryingPan" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">@FryingPan</a>
          <br />
          Twitch: <a href="https://twitch.tv/not_nang" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">not_nang</a>, <a href="https://twitch.tv/fryingpan" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">fryingpan</a>
        </p>
    </section>
  </article>
  `,
  },
  {
    title: "Open Source Bounties at Cortex",
    url: "/blog/open-source-bounties",
    excerpt:
      "Cortex introduces monetary bounties for significant open source contributions. Solve big issues, get paid, and help build the best AI code editor in the world.",
    date: "2024-09-28",
    author: "Cortex Team",
    readingTime: "2 min",
    thumbnail: "/images/blog/blog-default.png",
    tags: [
      "open source",
      "bounties",
      "contributions",
      "community",
      "development",
    ],
    content: `<article class="mx-auto max-w-4xl space-y-8 px-4 py-8 text-gray-800 dark:text-gray-200 sm:px-6 lg:px-8">
      <section class="space-y-6">
        <h2 class="text-xl font-bold text-primary-600 dark:text-primary-400 sm:text-2xl">
          Open Source Bounties At Cortex 🗣️
        </h2>
        <p class="font-bold">
          TLDR: 🍐 Solve big issues, get PAID 💸 🍐
        </p>
        <p>
          As you may know, Cortex is an Open Source AI Code Editor and fully transparent to the public. We are driven by our open source community that is working under the shared goal of making the best AI code editor in the world. However, sometimes we have bigger tasks that need more expertise and time from a contributor. This requires a lot of effort, so we want to provide more incentive and rewards for these contributors.
        </p>
      </section>

      <section class="space-y-6">
        <h2 class="text-xl mt-4 font-bold text-primary-600 dark:text-primary-400 sm:text-2xl">
          Introducing Cortex's Open Source Bounties!
        </h2>
        <p>
          For some larger tasks, we will add a monetary bounty, defined in the issue description. Simply put, if you complete the issue (i.e. your code gets merged), you will get money as a reward. Due to the fast pace we need for Cortex, multiple people may work on the same task at the same time independently. However, if only one gets merged, a certain other amount of worthy attempts should be compensated as well for the efforts.
        </p>
        <p>
          If you have a worthy attempt (and we will be generous with this), you will be rewarded as well by the attempt bounty, which is also pre-set in the issue description.
        </p>
      </section>

      <section class="space-y-6">
        <h2 class="text-xl mt-4 font-bold text-primary-600 dark:text-primary-400 sm:text-2xl">
          How to Participate
        </h2>
        <p>
          Simply look for tickets tagged with "Bounty" <a href="https://github.com/Frankenstein-Labs/cortex-code/labels/Bounty" class="text-primary-600 hover:underline">here</a>. These larger tasks often require context for Cortex and expertise, so they will likely be application-based to start. The link to apply (takes less than a minute) will also be in the issue description.
        </p>
        <p>
          We hope that this adds even more whimsy to bringing the best AI code editor into existence together.
        </p>
      </section>
    </article>`,
  },

  {
    title: "Cortex Open Source Fixes",
    author: "Cortex Team, Jyoutir",
    readingTime: "4 min",
    date: "2024-10-12",
    excerpt:
      "View Cortex's changes to correct past mistakes and ensure compliance with open source standards.",
    thumbnail: "/images/blog/blog-default.png",
    tags: ["open-source", "Continue.dev", "spreading love", "accountability"],
    url: "/blog/pearai-open-source-fixes",
    content: `<article
      class="mx-auto max-w-4xl space-y-8 px-4 py-8 text-gray-800 dark:text-gray-200 sm:px-6 lg:px-8"
    >
      <p class="text-base font-light leading-relaxed sm:text-lg md:text-xl">
        We have made a mistake, and for this we apologize to Continue and the Open Source community. We genuinely want to learn from our mistakes and grow.
        To fix this, we made big changes, and we had them reviewed by friends in the open source space, along with a law team to ensure we did everything the right way this time.
        These are the changes Cortex made in attempts to correct our mistakes.
      </p>

      <h2 class="my-4 text-2xl font-bold text-primary-600 dark:text-primary-400 sm:mb-6 sm:mt-12 sm:text-3xl">
        Starting Fresh and Being True Forks 🍴
      </h2>

      <p class="text-base sm:text-lg mb-4">
        We've rebuilt from scratch, starting fresh with zero stars on our new repository, leaving behind our 2k+ star repo to prioritize accountability and staying true to open source. This means our repositories accurately display true forks, marked by GitHub's built-in fork tag.
      </p>

      <figure class="my-8 sm:my-12">
        <img
          src="/images/blog/continue-forked.jpg"
          alt="Cortex's temp-repo forked from continuedev/continue"
          class="w-full rounded-xl shadow-lg"
        />
        <figcaption class="mt-4 text-center text-sm italic text-gray-600 mb-4">
          Note: <code class="bg-gray-200 dark:bg-gray-700 px-1 rounded">temp-repo</code> will be renamed to <code class="bg-gray-200 dark:bg-gray-700 px-1 rounded">pearai-submodule</code>.
        </figcaption>
      </figure>

      <figure class="my-8 sm:my-12">
        <img
          src="/images/blog/vscode-forked.png"
          alt="Cortex's pearai-app forked from microsoft/vscode"
          class="w-full rounded-xl shadow-lg"
        />
      </figure>

      <h2 class="my-4 text-2xl font-bold text-primary-600 dark:text-primary-400 sm:mb-6 sm:mt-12 sm:text-3xl">
        Correct Licensing 📄
      </h2>

      <p class="text-base sm:text-lg mb-4">
        The fork of Continue is permanently licensed under Apache 2.0, and this will never change. View it here: <a href="https://github.com/trypear/temp-repo/blob/main/LICENSE" class="font-medium text-blue-600 hover:underline dark:text-blue-400">License</a>. While the VSCode fork retains its original MIT License, with details provided in the README. We've reapplied changes to ensure full compliance with the Apache 2.0 license, resolving previous code attribution issues.
      </p>

      <figure class="mb-4 sm:my-12">
        <img
          src="/images/blog/apache-license.jpg"
          alt="apache license plain"
          class="w-full rounded-xl shadow-lg"
        />
      </figure>

      <figure class="my-8 sm:my-12">
        <img
          src="/images/blog/mit-license.jpg"
          alt="mit license"
          class="w-full rounded-xl shadow-lg"
        />
      </figure>

      <h2 class="my-4 text-2xl font-bold text-primary-600 dark:text-primary-400 sm:mb-6 sm:mt-12 sm:text-3xl">
        Complete Transparency 🔎
      </h2>
      <p class="text-base sm:text-lg mb-4">
        We aim for complete transparency, making sure that everyone understands that our pearai-submodule repository is a fork of Continue (<a href="https://github.com/continuedev/continue" class="font-medium text-blue-600 hover:underline dark:text-blue-400">Continue GitHub</a>), This is an important part of our current functionality. In the future, we plan to diverge and innovate further, working towards creating the best AI-powered code editor.
      </p>

      <figure class="my-8 sm:my-12">
        <img
          src="/images/blog/continue-credit.jpg"
          alt="continue credit"
          class="w-full rounded-xl shadow-lg"
        />
      </figure>

        <figure class="my-8 sm:my-12">
        <img
          src="/images/blog/continue-dev.jpg"
          alt="continue credit"
          class="w-full rounded-xl shadow-lg"
        />
      </figure>

      <p class="text-base sm:text-lg my-4">
        Once again, we apologize to Continue and the open source community. We encourage everyone to explore the incredible work being done by the Continue team (<a href="https://github.com/continuedev/continue" class="font-medium text-blue-600 hover:underline dark:text-blue-400">Continue GitHub</a>). We hope to learn from our mistakes, and move forward responsibly. We will be continuing with our original plan of differentiating from Continue and other competitors, to simply provide the best AI-powered code editor and allow users to make what they want.
      </p>
    </article>`,
  },
  {
    title: "Introducing Cortex Creator (Beta) — Powered By aider*",
    url: "/blog/introducing-pearai-creator-beta",
    excerpt:
      "Cortex Creator can build apps, fix your bugs, and implement new features for you — all automatically. Learn how to use this powerful new feature powered by aider.",
    date: "2024-10-23",
    author: "Cortex Team",
    readingTime: "2 min",
    thumbnail: "/images/blog/blog-default.png",
    tags: ["Cortex Creator", "aider", "feature announcement", "beta"],
    content: `<article class="mx-auto max-w-4xl space-y-8 px-4 py-8 text-gray-800 dark:text-gray-200 sm:px-6 lg:px-8">
      <section class="space-y-6">
        <p class="text-base font-light leading-relaxed sm:text-lg md:text-xl">
          Cortex Creator can build apps, fix your bugs, and implement new features for you — all automatically.
        </p>

        <p class="text-base font-light leading-relaxed sm:text-lg md:text-xl">Cortex is an open-source AI code editor. We just introduced Cortex Inventory, which includes the best-on-market tools for every part of coding with AI.</p>

        <p class="text-base font-light leading-relaxed sm:text-lg md:text-xl"><a href="https://aider.chat/" class="text-primary-600 hover:underline">aider</a> is one of the most powerful code generation tools right now. It scored one of the highest <a href="https://aider.chat/2024/06/02/main-swe-bench.html" class="text-primary-600 hover:underline">SWE Bench</a> benchmark. We're excited to announce it is now added to the Cortex Inventory!</p>

        <p class="text-base font-light leading-relaxed sm:text-lg md:text-xl">When you ask for a new feature, bug fix, or new app — it can do just that! It has full context of your codebase, has ability to create and edit multiple files.</p>

        <p class="text-base font-light leading-relaxed sm:text-lg md:text-xl">Try it out for free here: <a href="https://cortex.dev" class="text-primary-600 hover:underline">https://cortex.dev</a></p>

        <h2 class="text-xl font-bold text-primary-600 dark:text-primary-400 sm:text-2xl">Quick Demo</h2>
        <div class="aspect-video">
          <iframe
            class="w-full h-full"
            src="https://www.youtube.com/embed/OnerjUzIddY?si=H_dfqmnGIHd1eBm-"
            title="Cortex Creator (Powered by aider) Beta Demo"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen
          ></iframe>
        </div>

        <h2 class="text-xl font-bold text-primary-600 dark:text-primary-400 sm:text-2xl">
          How to Use Cortex Creator (for free!)
        </h2>
        <ol class="list-decimal pl-6 space-y-4">
          <li class="text-base font-light leading-relaxed sm:text-lg md:text-xl">
            If you already have Cortex installed, simply go to "Help" at the top and search "Update". It will automatically update you to the newest version of Cortex.
            <br/><br/>
            Otherwise, download the new Cortex here: <a href="https://cortex.dev/download" class="text-primary-600 hover:underline break-all">https://cortex.dev/download</a>
          </li>
          <li class="text-base font-light leading-relaxed sm:text-lg md:text-xl">Open up command pallette (CMD/CTRL + Shift + P) and select "Cortex Creator"</li>
          <li class="text-base font-light leading-relaxed sm:text-lg md:text-xl">The first time it runs, it will likely take a second to install and run aider. Every time after, it should be instant!</li>
          <li class="text-base font-light leading-relaxed sm:text-lg md:text-xl">Try it out! Ask for a new feature, a bug fix, or to start a new app. Please let us know your feedback!</li>
        </ol>

        <h2 class="text-xl font-bold text-primary-600 dark:text-primary-400 sm:text-2xl">
          [Option] Use Your Own API Key
        </h2>
        <p class="text-base font-light leading-relaxed sm:text-lg md:text-xl">
          Cortex Creator will work out of the box using our servers, but as always, you can use your own API key from OpenAI or Anthropic . Simply add the following to the "models" section in your ~/.pearai/config.json file:
        </p>
        <div class="overflow-x-auto rounded-lg bg-gray-100 p-4 my-4">
          <pre class="text-sm"><code>{
  "model": "claude-3-5-sonnet-20240620",
  "contextLength": 300000,
  "title": "claude (Cortex Creator)",
  "provider": "aider",
  "apiKey": "{YOUR_API_KEY}"
}</code></pre>
        </div>

        <h2 class="text-xl font-bold text-primary-600 dark:text-primary-400 sm:text-2xl">
          Troubleshooting
        </h2>
        <div class="space-y-4">
          <p class="text-base font-light leading-relaxed sm:text-lg md:text-xl">Cortex Creator is still in beta mode, so there may be a few rough edges.</p>
          <p class="text-base font-light leading-relaxed sm:text-lg md:text-xl">If Cortex Creator is not working at all (ie. lags with no response), it is likely due to an issue with the aider installation.</p>
          <p class="text-base font-light leading-relaxed sm:text-lg md:text-xl">If you are running into this, please message this in the Cortex Discord, as it will help us improve.</p>
          <p class="text-base font-light leading-relaxed sm:text-lg md:text-xl">To fix this, you may need to manually install aider here: <a href="https://aider.chat/docs/install.html" class="text-primary-600 hover:underline">https://aider.chat/docs/install.html</a>.</p>
          <p class="text-base font-light leading-relaxed sm:text-lg md:text-xl">Once you can type in 'aider' or 'python -m aider' into your terminal and aider runs well, then Cortex should work on its next run! If you have further issues, please reach out on Discord.</p>
        </div>
      </section>
      <p class="text-sm text-gray-500 italic">*View Cortex Disclaimer page <a href="/disclaimer" class="text-primary-600 hover:underline">here</a>.</p>
    </article>`,
  },
  {
    title: "Introducing Cortex Memory (Beta) — Powered By Mem0*",
    url: "/blog/introducing-pearai-memory-beta",
    excerpt:
      "Cortex Memory adds a memory layer to your conversation with Cortex Chat. It can intelligently remember facts about you based on your prompt and LLM response.",
    date: "2024-12-01",
    author: "Cortex Team",
    readingTime: "2 min",
    thumbnail: "/images/blog/blog-default.png",
    tags: ["Cortex Memory", "mem0", "feature announcement", "beta"],
    content: `<article class="mx-auto max-w-4xl space-y-8 px-4 py-8 text-gray-800 dark:text-gray-200 sm:px-6 lg:px-8">
      <section class="space-y-6">
        <p class="text-base font-light leading-relaxed sm:text-lg md:text-xl">
          Cortex Memory adds a memory layer to your conversation with Cortex Chat. It can intelligently remember facts about you based on your prompt and LLM response.
        </p>

        <p class="text-base font-light leading-relaxed sm:text-lg md:text-xl">The new Memory integration enables a more personalized and context-aware interaction, allowing Cortex to remember your coding preferences and codebase settings across sessions.</p>
        <p class="text-base font-light leading-relaxed sm:text-lg md:text-xl">Cortex is an open-source AI code editor. Cortex Memory is the latest integration in the suite of tools currently available on Cortex, alongside Search and Creator.</p>
        <p class="text-base font-light leading-relaxed sm:text-lg md:text-xl">Cortex Memory is powered by <a href="https://mem0.ai/" class="text-primary-600 hover:underline">mem0</a>, a self-improving memory layer, which adapts to and learns from your interactions with the LLM. </p>

        <p class="text-base font-light leading-relaxed sm:text-lg md:text-xl">Try it out for free here: <a href="https://cortex.dev" class="text-primary-600 hover:underline">https://cortex.dev</a></p>

        <h2 class="text-xl font-bold text-primary-600 dark:text-primary-400 sm:text-2xl">Quick Demo</h2>
         <div class="aspect-video">
          <iframe
            class="w-full h-full"
            src="https://www.youtube.com/embed/kLYhV0Fu3xY"
            title="Cortex Creator (Powered by aider) Beta Demo"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen
          ></iframe>
        </div>

        <h2 class="text-xl font-bold text-primary-600 dark:text-primary-400 sm:text-2xl">
          How to Use Cortex Memory (for free!)
        </h2>
        <ol class="list-decimal pl-6 space-y-4">
          <li class="text-base font-light leading-relaxed sm:text-lg md:text-xl">
            If you already have Cortex installed, simply go to "Help" at the top and search "Update". It will automatically update you to the newest version of Cortex.
            <br/><br/>
            Otherwise, download the new Cortex here: <a href="https://cortex.dev/download" class="text-primary-600 hover:underline break-all">https://cortex.dev/download</a>
          </li>
          <li class="text-base font-light leading-relaxed sm:text-lg md:text-xl">Open up Inventory Settings (CMD/CTRL + Shift + 1).</li>
          <li class="text-base font-light leading-relaxed sm:text-lg md:text-xl">Locate the Memory card in the inventory, and flick the toggle to on.</li>
          <li class="text-base font-light leading-relaxed sm:text-lg md:text-xl">You're all set! Cortex Memory will now automatically get to know you as you interact with Cortex Chat. Note that you can access the Memory control panel to add, edit, or delete memories (CMD/CTRL + 4).</li>
        </ol>
      </section>
      &nbsp;
      <p class="text-sm text-gray-500 italic">*View Cortex Disclaimer page <a href="/disclaimer" class="text-primary-600 hover:underline">here</a>.</p>
    </article>`,
  },
  {
    title: "Cortex Coding Agent — Powered By Roo Code / Cline*",
    url: "/blog/pearai-coding-agent",
    excerpt:
      "Cortex Coding Agent is a new feature that allows you to write code with Cortex Chat. It can intelligently write code based on your prompt and LLM response.",
    date: "2025-02-18",
    author: "Mohammed Abdelaziz, Nang",
    readingTime: "2 min",
    thumbnail: "/images/blog/pearai_v1.8.png",
    tags: ["Coding Agent", "Roo Code", "Cline", "feature announcement"],
    content: `<article class="mx-auto max-w-4xl space-y-8 px-4 py-8 text-gray-800 dark:text-gray-200 sm:px-6 lg:px-8">
      <section class="space-y-6">
        <p class="text-base font-light leading-relaxed sm:text-lg md:text-xl">
          We're thrilled to announce Cortex v1.8, featuring our groundbreaking Cortex Coding Agent! This new feature represents a significant leap forward in AI-assisted development, powered by Roo Code / Cline technology.
        </p>

        <p class="text-base font-light leading-relaxed sm:text-lg md:text-xl">The Cortex Coding Agent is a powerful AI assistant that can directly interact with your development environment (with your explicit permission) to write code for you. Through an intelligent feedback loop, it understands your project context and can generate, modify, and improve code based on your requirements.</p>

        <p class="text-base font-light leading-relaxed sm:text-lg md:text-xl">After extensive conversations with our pear users, we've discovered that many of our most engaged users are developers with less than 3 years of experience, primarily focused on building personal projects and software. This insight has shaped our vision moving forward.</p>

        <p class="text-base font-light leading-relaxed sm:text-lg md:text-xl">We believe that AI will significantly lower the barriers to software development, making personal software as commonplace as personal computers. With this vision in mind, we're focusing our efforts on becoming the best AI code editor for project building, while maintaining support for all development use cases.</p>

        <p class="text-base font-light leading-relaxed sm:text-lg md:text-xl">Try it out for free here: <a href="https://cortex.dev" class="text-primary-600 hover:underline">https://cortex.dev</a></p>

        <h2 class="text-xl font-bold text-primary-600 dark:text-primary-400 sm:text-2xl">Quick Demo</h2>
        <div class="relative w-full" style="padding-top: 56.25%">
          <iframe
            class="absolute top-0 left-0 w-full h-full"
            src="https://www.youtube.com/embed/wcaWUeaeqiA"
            title="Cortex Coding Agent Demo"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen
          ></iframe>
        </div>

        <h2 class="text-xl font-bold text-primary-600 dark:text-primary-400 sm:text-2xl">
          How to Get Started with Cortex v1.8
        </h2>
        <ol class="list-decimal pl-6 space-y-4">
          <li class="text-base font-light leading-relaxed sm:text-lg md:text-xl">
            If you already have Cortex installed, simply go to "Help" at the top and search "Update". It will automatically update you to v1.8.
            <br/><br/>
            New users can download Cortex here: <a href="https://cortex.dev/download" class="text-primary-600 hover:underline break-all">https://cortex.dev/download</a>
          </li>
          <li class="text-base font-light leading-relaxed sm:text-lg md:text-xl">Open up Inventory Settings (CMD/CTRL + Shift + 1).</li>
          <li class="text-base font-light leading-relaxed sm:text-lg md:text-xl">Find the Coding Agent card in the inventory and enable it.</li>
          <li class="text-base font-light leading-relaxed sm:text-lg md:text-xl">You're ready to go! Start by describing what you want to build, and watch as Cortex Coding Agent brings your ideas to life.</li>
        </ol>
      </section>
      &nbsp;
      <p class="text-sm text-gray-500 italic">*View Cortex Disclaimer page <a href="/disclaimer" class="text-primary-600 hover:underline">here</a>.</p>
    </article>`,
  },
];
