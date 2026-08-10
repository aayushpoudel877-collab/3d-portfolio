import { motion } from "framer-motion";

const projects = [
  {
    title: "Portfolio Website",
    description:
      "A modern personal portfolio website showcasing skills, services, and selected projects.",
    tags: ["React", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Weather Prediction",
    description:
      "A machine learning project focused on predicting weather conditions using data analysis and ML techniques.",
    tags: ["Python", "Pandas", "Machine Learning"],
  },
  {
    title: "Medicine Reminder System",
    description:
      "A system designed to help users manage medicine schedules and receive timely reminders.",
    tags: ["Python", "Flask", "Database"],
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-blue-500">
            My Work
          </p>

          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
            Featured Projects
          </h2>

          <p className="mt-4 max-w-2xl text-gray-600 dark:text-gray-400">
            A selection of projects I've worked on while building my skills
            in web development, programming, and machine learning.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((project) => (
            <motion.article
              key={project.title}
              variants={itemVariants}
              className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl dark:border-gray-800 dark:bg-gray-900"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-xl font-bold text-blue-500">
                {project.title.charAt(0)}
              </div>

              <h3 className="text-xl font-semibold">
                {project.title}
              </h3>

              <p className="mt-3 leading-7 text-gray-600 dark:text-gray-400">
                {project.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}