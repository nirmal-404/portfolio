import React, { useState } from 'react'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'

// Define skill categories with their icons
const skillsByCategory = {
  language: [
    { name: "JavaScript", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg" },
    { name: "TypeScript", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/typescript/typescript-original.svg" },
    { name: "C", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/c/c-original.svg" },
    { name: "C++", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/cplusplus/cplusplus-original.svg" },
    { name: "C#", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/csharp/csharp-original.svg" },
    { name: "Java", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/java/java-original.svg" },
    { name: "Python", icon: "https://www.vectorlogo.zone/logos/python/python-icon.svg" },
    { name: "Kotlin", icon: "https://www.vectorlogo.zone/logos/kotlinlang/kotlinlang-icon.svg" },
    { name: "PHP", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/php/php-original.svg" }
  ],
  frontend: [
    { name: "HTML", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original-wordmark.svg" },
    { name: "CSS", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original-wordmark.svg" },
    { name: "Bootstrap", icon: "https://getbootstrap.com/docs/5.0/assets/brand/bootstrap-logo.svg" },
    { name: "Tailwind", icon: "https://www.svgrepo.com/show/374118/tailwind.svg" },
    { name: "Nativewind", icon: "https://www.svgrepo.com/show/473474/wind.svg" },
    { name: "React", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original-wordmark.svg" },
    { name: "Angular", icon: "https://angular.io/assets/images/logos/angular/angular.svg" },
    { name: "Redux", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/redux/redux-original.svg" },
    { name: "Zustand", icon: "https://zustand-demo.pmnd.rs/favicon.ico" },
    { name: "Clerk", icon: "https://clerk.com/v2/favicon.ico" },
    { name: "Expo", icon: "https://www.vectorlogo.zone/logos/expoio/expoio-ar21~bgwhite.svg" },
    { name: "Next.js", icon: "https://www.vectorlogo.zone/logos/nextjs/nextjs-icon.svg" },
    { name: "ShadCnUI", icon: "https://ui.shadcn.com/favicon.ico" },
    { name: "daisyUI", icon: "https://img.daisyui.com/images/daisyui/daisyui-logo-192.png" },
  ],
  backend: [
    { name: "Node.js", icon: "https://www.vectorlogo.zone/logos/nodejs/nodejs-icon.svg" },
    { name: "Express", icon: "https://i.cloudup.com/zfY6lL7eFa-3000x3000.png" },
    { name: "NestJS", icon: "https://www.vectorlogo.zone/logos/nestjs/nestjs-icon.svg" },
    { name: "Spring", icon: "https://www.vectorlogo.zone/logos/springio/springio-icon.svg" },
    { name: ".NET", icon: "https://www.vectorlogo.zone/logos/dotnet/dotnet-tile.svg" },
    { name: "Bun", icon: "https://www.vectorlogo.zone/logos/bunsh/bunsh-icon.svg" },
    { name: "Hono", icon: "https://upload.wikimedia.org/wikipedia/commons/6/60/Hono-logo.svg" },
    { name: "GraphQL", icon: "https://www.vectorlogo.zone/logos/graphql/graphql-icon.svg" },
    { name: "Socket.IO", icon: "https://www.vectorlogo.zone/logos/socketio/socketio-icon.svg" },
    { name: "RabbitMQ", icon: "https://www.svgrepo.com/show/303576/rabbitmq-logo.svg" },
    { name: "Kafka", icon: "https://www.vectorlogo.zone/logos/apache_kafka/apache_kafka-ar21~bgwhite.svg" },
    { name: "Upstash", icon: "https://upstash.com/icons/apple-touch-icon.png" },
    { name: "Drizzle", icon: "https://orm.drizzle.team/favicon.ico" },
    { name: "Better Auth", icon: "https://www.better-auth.com/favicon/favicon.ico" },
    { name: "Appwrite", icon: "https://www.vectorlogo.zone/logos/appwriteio/appwriteio-icon.svg" },
  ],
  database: [
    { name: "MongoDB", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/mongodb/mongodb-original-wordmark.svg" },
    { name: "MySQL", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/mysql/mysql-original-wordmark.svg" },
    { name: "PostgreSQL", icon: "https://www.vectorlogo.zone/logos/postgresql/postgresql-icon.svg" },
    { name: "SQL Server", icon: "https://www.svgrepo.com/show/303229/microsoft-sql-server-logo.svg" },
    { name: "MariaDB", icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSP2TPZEoU_WaztHovZN7mFiZRk5Zfd1ZfP1hYqwFDDVw&s" },
    { name: "SQLite", icon: "https://www.vectorlogo.zone/logos/sqlite/sqlite-icon.svg" },
    { name: "Redis", icon: "https://www.vectorlogo.zone/logos/redis/redis-official.svg" },
    { name: "Prisma", icon: "https://www.svgrepo.com/show/373776/light-prisma.svg" },
    { name: "Drizzle", icon: "https://orm.drizzle.team//favicon.ico" },
    { name: "Sequelize", icon: "https://www.svgrepo.com/show/374071/sequelize.svg" },
    { name: "Hibernate", icon: "https://www.svgrepo.com/show/353874/hibernate.svg" },
    { name: "Neon", icon: "https://raw.githubusercontent.com/gilbarbara/logos/main/logos/neon-icon.svg" },
  ],
  devops: [
    { name: "Docker", icon: "https://www.svgrepo.com/show/448221/docker.svg" },
    { name: "Kubernetes", icon: "https://www.svgrepo.com/show/376331/kubernetes.svg" },
    { name: "Terraform", icon: "https://www.vectorlogo.zone/logos/terraformio/terraformio-icon.svg" },
    { name: "Ansible", icon: "https://www.vectorlogo.zone/logos/ansible/ansible-icon.svg" },
    { name: "GitHub Actions", icon: "https://icon.icepanel.io/Technology/svg/GitHub-Actions.svg" },
    { name: "Azure", icon: "https://www.vectorlogo.zone/logos/microsoft_azure/microsoft_azure-icon.svg" },
    { name: "Vercel", icon: "https://www.vectorlogo.zone/logos/vercel/vercel-icon.svg" },
    { name: "Railway", icon: "https://railway.com/favicon-96x96.png" },
    { name: "Netify", icon: "https://app.netlify.com/favicon-48x48.png" },
    { name: "LocalStack", icon: "https://cdn.prod.website-files.com/6539036f80ddc9e9a467134e/65546e419e7e9b3f9cf3408c_favicon.png" },
    { name: "Jenkins", icon: "https://www.vectorlogo.zone/logos/jenkins/jenkins-icon.svg" },
    { name: "Prometheus", icon: "https://www.vectorlogo.zone/logos/prometheusio/prometheusio-icon.svg" },
    { name: "Grafana", icon: "https://www.vectorlogo.zone/logos/grafana/grafana-icon.svg" },
    { name: "Sentry", icon: "https://www.vectorlogo.zone/logos/sentryio/sentryio-ar21~bgwhite.svg" },
  ],
  tools: [
    { name: "Git", icon: "https://www.vectorlogo.zone/logos/git-scm/git-scm-icon.svg" },
    { name: "GitHub", icon: "https://www.vectorlogo.zone/logos/github/github-tile.svg" },
    { name: "BitBucket", icon: "https://wac-cdn.atlassian.com/assets/img/favicons/bitbucket/favicon-32x32.png" },
    { name: "GitTea", icon: "https://about.gitea.com/gitea.png" },
    { name: "Postman", icon: "https://www.vectorlogo.zone/logos/getpostman/getpostman-icon.svg" },
    { name: "API Dog", icon: "https://assets.apidog.com/static/logo/favicon.ico" },
    { name: "Figma", icon: "https://www.vectorlogo.zone/logos/figma/figma-icon.svg" },
    { name: "Linux", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/linux/linux-original.svg" },
    { name: "Jira", icon: "https://www.vectorlogo.zone/logos/atlassian_jira/atlassian_jira-icon.svg" },
    { name: "Trello", icon: "https://cdn.worldvectorlogo.com/logos/jira-1.svg" },
  ]
};

// Categories with display names
const categories = [
  { id: "all", name: "All Skills" },
  { id: "language", name: "Languages" },
  { id: "frontend", name: "Frontend" },
  { id: "backend", name: "Backend" },
  { id: "database", name: "Databases + ORMs" },
  { id: "devops", name: "DevOps" },
  { id: "tools", name: "Tools" },
];

const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const getVisibleSkills = () => {
    if (activeCategory === "all") {
      // Get all skills from all categories
      return Object.values(skillsByCategory).flatMap(skills => skills);
    }
    return skillsByCategory[activeCategory] || [];
  };

  return (
    <section id="skills" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-6xl">
        <div className="text-left mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="section-kicker">Technical Stack</p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Skills &amp; <span className="text-gradient">Technologies</span>
            </h2>
            <p className="text-muted-foreground mt-3 max-w-2xl text-sm sm:text-base">
              Languages, frameworks, databases, and DevOps tooling I use to build reliable software and cloud infrastructure.
            </p>
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-start gap-2 mb-8">
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveCategory(category.id)}
              className={cn(
                "px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer",
                activeCategory === category.id
                  ? "bg-gradient-to-r from-[#0875F5] to-[#08C5EE] text-[#F7F9FC] shadow-[0_6px_20px_-4px_rgba(8,197,238,0.45)]"
                  : "border border-[#0875F5]/25 bg-card/75 text-muted-foreground hover:border-[#08C5EE]/50 hover:text-foreground"
              )}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Skills Icons Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3.5 md:gap-4">
          {getVisibleSkills().map((skill, index) => (
            <motion.div
              key={`${skill.name}-${index}`}
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 320, damping: 22 }}
              className="group relative flex flex-col items-center justify-center gap-2.5 overflow-hidden rounded-xl border border-[#0875F5]/22 bg-card/85 p-3.5 shadow-[0_12px_28px_-14px_rgba(3,13,32,0.7)] transition-all duration-300 hover:border-[#08C5EE]/60 hover:shadow-[0_14px_30px_-10px_rgba(8,197,238,0.22)]"
            >
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#08C5EE]/12 via-transparent to-[#0875F5]/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="relative flex h-10 w-10 items-center justify-center rounded-lg bg-background/50 p-1.5 border border-[#0875F5]/15">
                <img
                  src={skill.icon}
                  alt={skill.name}
                  loading="lazy"
                  className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <span className="relative text-center text-xs font-medium text-muted-foreground transition-colors group-hover:text-foreground">
                {skill.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;