const techStack = [
  {
    name: "MongoDB",
    tag: "Document Database",
    description:
      "Stores JSON-like documents with dynamic schemas, which makes it simple to evolve application data models without complex migrations.",
    highlights: [
      "Flexible document structure for nested data",
      "Powerful aggregation pipeline for analytics",
      "Horizontal scaling through sharding"
    ],
    accent: "mongo"
  },
  {
    name: "Express.js",
    tag: "Backend Framework",
    description:
      "A minimalist web framework for Node.js that simplifies building REST and GraphQL APIs with routing, middleware, and tooling support.",
    highlights: [
      "Unopinionated architecture that adapts to project needs",
      "Rich middleware ecosystem for authentication, validation, and logging",
      "Pairs seamlessly with Node.js event-driven runtime"
    ],
    accent: "express"
  },
  {
    name: "React",
    tag: "Frontend Library",
    description:
      "A component-based UI library for building interactive user interfaces with declarative rendering and rich ecosystem tooling.",
    highlights: [
      "Reusable components and hooks for managing state",
      "Virtual DOM diffing for fast UI updates",
      "Server- and client-side rendering options"
    ],
    accent: "react"
  },
  {
    name: "Node.js",
    tag: "Runtime Environment",
    description:
      "A JavaScript runtime built on Chrome's V8 engine that allows developers to run JS on the server with non-blocking I/O capabilities.",
    highlights: [
      "Single-threaded event loop handles many concurrent requests",
      "NPM ecosystem with over a million packages",
      "Great for real-time applications and APIs"
    ],
    accent: "node"
  }
];

const workflow = [
  {
    title: "Client Interface",
    summary:
      "React handles the user interface, routing, and state management on the client side or through server-side rendering.",
    details: [
      "Components render data fetched from Express APIs",
      "Hooks handle UI state and data mutations",
      "Can integrate with Next.js, Remix, or other meta-frameworks"
    ]
  },
  {
    title: "API Layer",
    summary:
      "Express.js defines RESTful routes, middleware, and controllers that expose application functionality.",
    details: [
      "Middleware validates requests and handles authentication",
      "Controllers orchestrate business logic",
      "Error handling and logging keep services reliable"
    ]
  },
  {
    title: "Business Logic",
    summary:
      "Node.js runtime executes JavaScript on the server, connecting Express routes to database operations and third-party services.",
    details: [
      "Leverages npm modules for utilities and integrations",
      "Supports asynchronous operations with promises and async/await",
      "Shares types and validation schemas with the frontend"
    ]
  },
  {
    title: "Data Layer",
    summary:
      "MongoDB stores documents and collections that persist application data in a scalable, JSON-friendly format.",
    details: [
      "Schemas can be enforced with tools like Mongoose",
      "Replica sets provide redundancy and failover",
      "Full-text search, geospatial queries, and analytics"
    ]
  }
];

const advantages = [
  {
    title: "Single Language Across the Stack",
    description:
      "JavaScript is used on both the client and server, allowing teams to share code, models, and developer expertise end-to-end."
  },
  {
    title: "Rapid Prototyping",
    description:
      "The combination of React components, Express routing, and flexible MongoDB schemas accelerates building MVPs and iterating quickly."
  },
  {
    title: "Rich Ecosystem",
    description:
      "Node's npm registry and React's community offer thousands of pre-built integrations, UI libraries, testing tools, and deployment workflows."
  },
  {
    title: "Scalability",
    description:
      "MongoDB's horizontal scaling, stateless Express servers, and React's efficient rendering help MERN apps scale from prototypes to production workloads."
  }
];

const faqs = [
  {
    question: "Is MERN suitable for large-scale applications?",
    answer:
      "Yes. Many enterprise teams pair MERN with architectural patterns like microservices, containerization, and managed MongoDB clusters to support millions of users."
  },
  {
    question: "How does MERN compare to MEAN?",
    answer:
      "MEAN replaces React with Angular. Teams choose MERN when they prefer React's component flexibility, extensive ecosystem, and learning curve aligned with modern front-end trends."
  },
  {
    question: "Do I need Next.js to use MERN?",
    answer:
      "No, but frameworks like Next.js can improve developer experience with file-based routing, API routes, and server-side rendering on top of React within the MERN approach."
  }
];

function SectionHeader({ eyebrow, title, description }) {
  return (
    <header className="section-header">
      {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </header>
  );
}

function TechCard({ tech }) {
  return (
    <article className={`tech-card tech-card--${tech.accent}`}>
      <div className="tech-card__header">
        <p className="tech-card__tag">{tech.tag}</p>
        <h3>{tech.name}</h3>
      </div>
      <p className="tech-card__description">{tech.description}</p>
      <ul className="tech-card__list">
        {tech.highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </article>
  );
}

function WorkflowCard({ stage }) {
  return (
    <article className="workflow-card">
      <h3>{stage.title}</h3>
      <p>{stage.summary}</p>
      <ul>
        {stage.details.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </article>
  );
}

function AdvantageCard({ item }) {
  return (
    <article className="advantage-card">
      <h3>{item.title}</h3>
      <p>{item.description}</p>
    </article>
  );
}

export default function Page() {
  return (
    <main className="page">
      <section className="hero">
        <div className="container hero__content">
          <div>
            <p className="hero__eyebrow">Full-Stack JavaScript</p>
            <h1>What is the MERN Stack?</h1>
            <p className="hero__lead">
              MERN is a popular full-stack JavaScript stack composed of MongoDB, Express.js, React, and Node.js. It empowers teams to build end-to-end web applications using a single programming language while benefiting from a vibrant ecosystem.
            </p>
            <div className="hero__cta">
              <a className="button" href="#stack-overview">
                Explore the Technologies
              </a>
              <a className="button button--ghost" href="#faq">
                Read the FAQ
              </a>
            </div>
          </div>
          <div className="hero__diagram">
            <div className="diagram">
              <div className="diagram__layer diagram__layer--client">
                <span>Client</span>
                <strong>React</strong>
              </div>
              <div className="diagram__layer diagram__layer--api">
                <span>API</span>
                <strong>Express.js</strong>
              </div>
              <div className="diagram__layer diagram__layer--runtime">
                <span>Runtime</span>
                <strong>Node.js</strong>
              </div>
              <div className="diagram__layer diagram__layer--data">
                <span>Database</span>
                <strong>MongoDB</strong>
              </div>
            </div>
            <p className="diagram__caption">
              Each technology plays a distinct role while sharing JavaScript as the common language.
            </p>
          </div>
        </div>
      </section>

      <section id="stack-overview" className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Stack Fundamentals"
            title="A Closer Look at Each MERN Layer"
            description="Together these four technologies create a cohesive development experience from database to user interface."
          />
          <div className="tech-grid">
            {techStack.map((tech) => (
              <TechCard key={tech.name} tech={tech} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHeader
            eyebrow="End-to-End Flow"
            title="How Data Moves Through a MERN Application"
            description="From user interactions in React to data persistence in MongoDB, here is how a typical request journeys through the stack."
          />
          <div className="workflow-grid">
            {workflow.map((stage) => (
              <WorkflowCard key={stage.title} stage={stage} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Why Teams Choose MERN"
            title="Key Advantages"
            description="Beyond sharing a language, the MERN stack unlocks pragmatic benefits for modern product teams."
          />
          <div className="advantage-grid">
            {advantages.map((item) => (
              <AdvantageCard key={item.title} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="section section--alt">
        <div className="container">
          <SectionHeader
            eyebrow="Common Questions"
            title="MERN Stack FAQ"
            description="Quick answers to frequent questions when teams evaluate the MERN stack."
          />
          <div className="faq-list">
            {faqs.map((faq) => (
              <article key={faq.question} className="faq-item">
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container cta__inner">
          <div>
            <h2>Build Your Next Project with MERN</h2>
            <p>
              Whether you&rsquo;re prototyping a startup idea or scaling an enterprise platform, MERN offers the flexibility, performance, and community support to deliver quickly.
            </p>
          </div>
          <a className="button" href="https://www.mongodb.com/mern-stack" target="_blank" rel="noreferrer">
            Explore Tutorials
          </a>
        </div>
      </section>
    </main>
  );
}
