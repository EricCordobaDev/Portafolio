"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
     Code,
     User,
     Briefcase,
     GraduationCap,
     Mail,
     Github,
     Linkedin,
     ExternalLink,
     ChevronRight,
     Menu,
     X,
     ArrowRight,
     Moon,
     Sun,
     Phone,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function PortfolioV2() {
     const [activeSection, setActiveSection] = useState("home")
     const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
     const [darkMode, setDarkMode] = useState(true)

     // Cambiar tema claro/oscuro
     useEffect(() => {
          if (darkMode) {
               document.documentElement.classList.add("dark")
          } else {
               document.documentElement.classList.remove("dark")
          }
     }, [darkMode])

     // Cambiar sección activa basado en scroll
     useEffect(() => {
          const handleScroll = () => {
               const sections = document.querySelectorAll("section")
               const scrollPosition = window.scrollY + 100

               sections.forEach((section) => {
                    const sectionTop = section.offsetTop
                    const sectionHeight = section.offsetHeight

                    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                         setActiveSection(section.id)
                    }
               })
          }

          window.addEventListener("scroll", handleScroll)
          return () => window.removeEventListener("scroll", handleScroll)
     }, [])

     const navItems = [
          { id: "home", label: "Inicio", icon: <Code size={18} /> },
          { id: "about", label: "Sobre mí", icon: <User size={18} /> },
          { id: "projects", label: "Proyectos", icon: <Briefcase size={18} /> },
          { id: "education", label: "Educación", icon: <GraduationCap size={18} /> },
          { id: "contact", label: "Contacto", icon: <Mail size={18} /> },
     ]

     const skills = [
          { category: "Frontend", items: ["React", "Angular", "Next.js", "JavaScript", "HTML/CSS", "TypeScript", "Tailwind CSS"] },
          { category: "Backend", items: ["Laravel", "PHP", "Java", "Spring Boot", "Python", "N8N"] },
          { category: "Base de Datos", items: ["MySQL", "PostgreSQL", "Supabase"] },
          { category: "Cloud & DevOps", items: ["AWS", "Git", "GitHub", "Google Cloud"] },
     ]

     const projects = [

          {
               title: "Proyecto final de grado GameLive",
               description: "Desarrollo de sitios web modernos y responsivos utilizando las mejores prácticas de desarrollo frontend.",
               technologies: ["PHP", "Laravel", "Tailwind CSS", "React", "Javascript", "MySQL"],
               image: "/gamelive.png",
               github: "https://github.com/EricCordobaDev/ProyectoFinalDaw2",
               demo: "https://gamelive.somontanosocial.com/",
          },
           {
               title: "Fashion AI",
               description: "Es una herramienta que utiliza inteligencia artificial para generar imágenes fotorrealistas de alta calidad para tiendas de moda. Permite a los usuarios crear contenido profesional subiendo una foto de un modelo o maniquí y una foto de la prenda de ropa, para luego generar las imágenes combinadas.",
               technologies: ["Next.js", "Tailwind CSS", "React", "TypeScript", "AI SDK"," Supabase"],
               image: "/FashionAI.png",          
               demo: "https://fashion-ai-nu-neon.vercel.app/",
          },
          
          {
               title: "Web de Sonam centro medico estetico ",
               description: "Desarrollo de chatbots inteligentes durante las prácticas en Somontano Social, implementando IA para automatizar respuestas.",
               technologies: ["Next.js", "Tailwind CSS", "React", "JavaScript"],
               image: "/sonam.png",
               github: "https://github.com/EricCordobaDev/Sonam-WebSite",
               demo: "https://sonam-web.vercel.app/",
          },
          {
               title: "Web de restaurante el Cacao Monzón",
               description: "Aplicación web para gestión y monitoreo de sistemas energéticos, desarrollada durante prácticas en Alumbra Energía.",
               technologies: ["Next.js", "Tailwind CSS", "React", "JavaScript"],
               image: "/el cacao.png",
               github: "https://github.com/EricCordobaDev/El-caco-Restaurante",
               demo: "https://elcacaomonzon.vercel.app/",
          },
     ]

     const education = [
          {
               period: "2021 - 2023",
               title: "Grado Medio Sistemas Microinformáticos y Redes",
               institution: "IES José Mor de Fuentes",
               description: "Formación en administración de sistemas, redes informáticas y soporte técnico.",
          },
          {
               period: "2023 - 2025",
               title: "Grado Superior Desarrollo de Aplicaciones Web",
               institution: "IES José Mor de Fuentes",
               description: "Formación especializada en desarrollo web, programación y tecnologías modernas.",
          },
          {
               period: "2025",
               title: "Curso Gemini de Google",
               institution: "inmersion AI",
               description: "Curso intensivo sobre el modelo de lenguaje Gemini de Google y sus aplicaciones.",
          },
          {
               period: "2025",
               title: "Curso de Iniciación a los flujos de trabajo con Inteligencia Artificial",
               institution: "Big school",
               description: "Curso intensivo sobre integración de IA en flujos de trabajo y automatización.",
          },
           {
               period: "2025",
               title: "Curso de Big Data y Análitica Avanzada",
               institution: "ADAMS Formación Zaragoza",
               description: "Curso sobre análisis de grandes volúmenes de datos y técnicas avanzadas de analítica.",
          }
     ]

     return (

          <div className="min-h-screen bg-gray-50 dark:bg-[#0f172a] text-gray-900 dark:text-gray-100 font-sans transition-colors duration-300">
               {/* Header */}
               <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-[#0f172a]/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
                    <div className="container mx-auto px-4 flex justify-between items-center h-16">
                         <div className="flex items-center gap-2">
                              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-indigo-500 flex items-center justify-center text-white font-bold">
                                   EC
                              </div>
                              <span className="font-bold text-xl hidden sm:block">Eric Córdoba</span>
                         </div>

                         {/* Desktop Navigation */}
                         <nav className="hidden md:flex items-center gap-1">
                              {navItems.map((item) => (
                                   <a
                                        key={item.id}
                                        href={`#${item.id}`}
                                        className={`px-4 py-2 rounded-md transition-colors ${activeSection === item.id
                                                  ? "bg-gray-100 dark:bg-gray-800 text-teal-500 dark:text-teal-400"
                                                  : "hover:bg-gray-100 dark:hover:bg-gray-800/50"
                                             }`}
                                   >
                                        {item.label}
                                   </a>
                              ))}
                         </nav>

                         <div className="flex items-center gap-2">
                              <Button variant="ghost" size="icon" onClick={() => setDarkMode(!darkMode)} className="rounded-full">
                                   {darkMode ? <Sun size={20} /> : <Moon size={20} />}
                              </Button>

                              <Button
                                   variant="ghost"
                                   size="icon"
                                   className="md:hidden rounded-full"
                                   onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                              >
                                   {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                              </Button>
                              <a href="/#contact">
                                   <Button className="hidden md:flex bg-gradient-to-r from-teal-500 to-indigo-500 hover:from-teal-600 hover:to-indigo-600 text-white border-0">
                                        Contactar
                                   </Button>
                              </a>
                         </div>
                    </div>
               </header>

               {/* Mobile Menu */}
               <AnimatePresence>
                    {mobileMenuOpen && (
                         <motion.div
                              initial={{ opacity: 0, y: -20 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -20 }}
                              className="fixed inset-0 z-40 bg-white dark:bg-[#0f172a] pt-16"
                         >
                              <nav className="container mx-auto px-4 py-8 flex flex-col gap-4">
                                   {navItems.map((item) => (
                                        <a
                                             key={item.id}
                                             href={`#${item.id}`}
                                             className="flex items-center justify-between p-4 rounded-lg border border-gray-200 dark:border-gray-800"
                                             onClick={() => setMobileMenuOpen(false)}
                                        >
                                             <div className="flex items-center gap-3">
                                                  <div className="p-2 rounded-md bg-gray-100 dark:bg-gray-800">{item.icon}</div>
                                                  <span className="font-medium">{item.label}</span>
                                             </div>
                                             <ChevronRight size={20} className="text-gray-400" />
                                        </a>
                                   ))}
                              </nav>
                         </motion.div>
                    )}
               </AnimatePresence>

               {/* Main Content */}
               <main className="pt-16">
                    {/* Hero Section */}
                    <section id="home" className="min-h-screen flex items-center py-20">
                         <div className="container mx-auto px-4">
                              <div className="grid md:grid-cols-2 gap-12 items-center">
                                   <motion.div
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.5 }}
                                        className="order-2 md:order-1"
                                   >
                                        <Badge className="mb-4 bg-teal-500/10 text-teal-500 dark:bg-teal-400/10 dark:text-teal-400 hover:bg-teal-500/20 dark:hover:bg-teal-400/20">
                                             Desarrollador Web - Inteligencia Artificial
                                        </Badge>
                                        <h1 className="text-4xl md:text-6xl font-bold mb-4">
                                             Hola, soy{" "}
                                             <span className="bg-gradient-to-r from-teal-500 to-indigo-500 bg-clip-text text-transparent">
                                                  Eric Córdoba
                                             </span>
                                        </h1>
                                        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                                             Desarrollador web especializado en aplicaciones modernas y soluciones de inteligencia artificial.
                                        </p>
                                        <div className="flex flex-wrap gap-4">
                                             <a href="#projects">
                                                  <Button className="bg-gradient-to-r from-teal-500 to-indigo-500 hover:from-teal-600 hover:to-indigo-600 text-white border-0">
                                                       Ver proyectos <ArrowRight className="ml-2 h-4 w-4" />
                                                  </Button>
                                             </a>
                                             <a href="/Curriculum.pdf" download="Eric_Cordoba_CV.pdf">
                                                  <Button variant="outline" className="border-gray-300 dark:border-gray-700">
                                                       Descargar CV
                                                  </Button>
                                             </a>
                                        </div>

                                        <div className="mt-12 flex gap-4">
                                             <a
                                                  href="https://github.com/EricCordobaDev"
                                                  target="_blank"
                                                  rel="noopener noreferrer"
                                                  className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:text-teal-500 dark:hover:text-teal-400 transition-colors"
                                             >
                                                  <Github size={20} />
                                             </a>
                                             <a
                                                  href="https://www.linkedin.com/in/eric-córdoba-mata-4194b5368"
                                                  target="_blank"
                                                  rel="noopener noreferrer"
                                                  className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:text-teal-500 dark:hover:text-teal-400 transition-colors"
                                             >
                                                  <Linkedin size={20} />
                                             </a>
                                             <a
                                                  href="mailto:cordobamataeric@gmail.com"
                                                  className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:text-teal-500 dark:hover:text-teal-400 transition-colors"
                                             >
                                                  <Mail size={20} />
                                             </a>
                                        </div>
                                   </motion.div>

                                   <motion.div
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.5, delay: 0.2 }}
                                        className="order-1 md:order-2 flex justify-center"
                                   >
                                        <div className="relative">
                                             <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-gradient-to-br from-teal-500 to-indigo-500 blur-3xl opacity-20 absolute -inset-4"></div>
                                             <div className="w-64 h-64 md:w-80 md:h-80 rounded-full border-2 border-gray-200 dark:border-gray-800 overflow-hidden relative z-10">
                                                  <img
                                                       src="/foto.jpg"
                                                       alt="Tu foto"
                                                       className="w-full h-full object-cover"
                                                  />
                                             </div>
                                        </div>
                                   </motion.div>
                              </div>
                         </div>
                    </section>

                    {/* About Section */}
                    <section id="about" className="py-20 bg-gray-100 dark:bg-gray-900/50">
                         <div className="container mx-auto px-4">
                              <div className="max-w-3xl mx-auto text-center mb-16">
                                   <Badge className="mb-4 bg-teal-500/10 text-teal-500 dark:bg-teal-400/10 dark:text-teal-400">
                                        Sobre mí
                                   </Badge>
                                   <h2 className="text-3xl font-bold mb-4">Conóceme mejor</h2>
                                   <p className="text-gray-600 dark:text-gray-300">
                                        Soy un desarrollador web junior con pasión por aprender nuevas tecnologías y crear soluciones
                                        innovadoras.
                                   </p>
                              </div>

                              <div className="grid md:grid-cols-2 gap-12 items-center">
                                   <div>
                                        <h3 className="text-2xl font-semibold mb-4">Mi historia</h3>
                                        <p className="text-gray-600 dark:text-gray-300 mb-6">
                                             Soy Eric Córdoba, un desarrollador web especializado en aplicaciones modernas y soluciones de inteligencia artificial. Mi pasión por la tecnología me impulsa a crear experiencias digitales innovadoras y funcionales.
                                        </p>
                                        <p className="text-gray-600 dark:text-gray-300 mb-6">
                                             Con formación en Desarrollo de Aplicaciones Web y experiencia práctica en desarrollo frontend, backend y tecnologías de IA, busco constantemente nuevos desafíos y oportunidades para seguir creciendo profesionalmente.
                                        </p>

                                        <div className="grid grid-cols-2 gap-4 mt-8">
                                             <div className="p-4 rounded-lg bg-white dark:bg-gray-800 shadow-sm">
                                                  <div className="text-3xl font-bold text-teal-500 dark:text-teal-400 mb-1">4+</div>
                                                  <div className="text-gray-600 dark:text-gray-300">Años de formación</div>
                                             </div>
                                             <div className="p-4 rounded-lg bg-white dark:bg-gray-800 shadow-sm">
                                                  <div className="text-3xl font-bold text-indigo-500 dark:text-indigo-400 mb-1">10+</div>
                                                  <div className="text-gray-600 dark:text-gray-300">Tecnologías dominadas</div>
                                             </div>
                                        </div>
                                   </div>

                                   <div>
                                        <h3 className="text-2xl font-semibold mb-6">Mis habilidades</h3>
                                        <Tabs defaultValue="Frontend" className="w-full">
                                             <TabsList className="grid grid-cols-4 mb-6">
                                                  {skills.map((skill) => (
                                                       <TabsTrigger key={skill.category} value={skill.category} className="text-xs">
                                                            {skill.category}
                                                       </TabsTrigger>
                                                  ))}
                                             </TabsList>

                                             {skills.map((skill) => (
                                                  <TabsContent key={skill.category} value={skill.category} className="mt-0">
                                                       <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                                            {skill.items.map((item) => (
                                                                 <div
                                                                      key={item}
                                                                      className="p-3 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center gap-2"
                                                                 >
                                                                      <div className="w-2 h-2 rounded-full bg-gradient-to-r from-teal-500 to-indigo-500"></div>
                                                                      <span>{item}</span>
                                                                 </div>
                                                            ))}
                                                       </div>
                                                  </TabsContent>
                                             ))}
                                        </Tabs>
                                   </div>
                              </div>
                         </div>
                    </section>

                    {/* Projects Section */}
                    <section id="projects" className="py-20">
                         <div className="container mx-auto px-4">
                              <div className="max-w-3xl mx-auto text-center mb-16">
                                   <Badge className="mb-4 bg-teal-500/10 text-teal-500 dark:bg-teal-400/10 dark:text-teal-400">
                                        Proyectos
                                   </Badge>
                                   <h2 className="text-3xl font-bold mb-4">Mi trabajo reciente</h2>
                                   <p className="text-gray-600 dark:text-gray-300">
                                        Aquí hay una selección de proyectos en los que he trabajado recientemente.
                                   </p>
                              </div>

                              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                                   {projects.map((project, index) => (
                                        <motion.div
                                             key={index}
                                             initial={{ opacity: 0, y: 20 }}
                                             whileInView={{ opacity: 1, y: 0 }}
                                             transition={{ duration: 0.5, delay: index * 0.1 }}
                                             viewport={{ once: true }}
                                        >
                                             <Card className="overflow-hidden h-full bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
                                                  <div className="relative">
                                                       <img
                                                            src={project.image || "/placeholder.svg"}
                                                            alt={project.title}
                                                            className="w-full h-48 object-cover"
                                                       />
                                                       <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 hover:opacity-100 transition-opacity flex items-end justify-between p-4">
                                                            <div className="flex gap-3">
                                                                 <a
                                                                      href={project.github}
                                                                      className="p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors"
                                                                 >
                                                                      <Github size={18} className="text-white" />
                                                                 </a>
                                                                 <a
                                                                      href={project.demo}
                                                                      className="p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors"
                                                                 >
                                                                      <ExternalLink size={18} className="text-white" />
                                                                 </a>
                                                            </div>
                                                       </div>
                                                  </div>
                                                  <CardContent className="p-6">
                                                       <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                                                       <p className="text-gray-600 dark:text-gray-300 mb-4">{project.description}</p>
                                                       <div className="flex flex-wrap gap-2">
                                                            {project.technologies.map((tech) => (
                                                                 <Badge
                                                                      key={tech}
                                                                      variant="outline"
                                                                      className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 border-0"
                                                                 >
                                                                      {tech}
                                                                 </Badge>
                                                            ))}
                                                       </div>
                                                  </CardContent>
                                             </Card>
                                        </motion.div>
                                   ))}
                              </div>
                         </div>
                    </section>

                    {/* Education Section */}
                    <section id="education" className="py-20 bg-gray-100 dark:bg-gray-900/50">
                         <div className="container mx-auto px-4">
                              <div className="max-w-3xl mx-auto text-center mb-16">
                                   <Badge className="mb-4 bg-teal-500/10 text-teal-500 dark:bg-teal-400/10 dark:text-teal-400">
                                        Educación
                                   </Badge>
                                   <h2 className="text-3xl font-bold mb-4">Mi formación académica</h2>
                                   <p className="text-gray-600 dark:text-gray-300">Mi trayectoria educativa y formación profesional.</p>
                              </div>

                              <div className="max-w-4xl mx-auto">
                                   {education.map((item, index) => (
                                        <motion.div
                                             key={index}
                                             initial={{ opacity: 0, y: 20 }}
                                             whileInView={{ opacity: 1, y: 0 }}
                                             transition={{ duration: 0.5, delay: index * 0.1 }}
                                             viewport={{ once: true }}
                                             className="flex gap-6 mb-12 last:mb-0"
                                        >
                                             <div className="hidden sm:block pt-1">
                                                  <div className="w-12 h-12 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center shadow-sm">
                                                       <div className="w-3 h-3 rounded-full bg-gradient-to-r from-teal-500 to-indigo-500"></div>
                                                  </div>
                                                  {index !== education.length - 1 && (
                                                       <div className="w-0.5 h-full bg-gray-200 dark:bg-gray-700 ml-6 mt-2"></div>
                                                  )}
                                             </div>

                                             <Card className="flex-1 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                                                  <CardContent className="p-6">
                                                       <Badge className="mb-2 bg-indigo-500/10 text-indigo-500 dark:bg-indigo-400/10 dark:text-indigo-400">
                                                            {item.period}
                                                       </Badge>
                                                       <h3 className="text-xl font-semibold mb-1">{item.title}</h3>
                                                       <p className="text-gray-500 dark:text-gray-400 mb-4">{item.institution}</p>
                                                       <p className="text-gray-600 dark:text-gray-300">{item.description}</p>
                                                  </CardContent>
                                             </Card>
                                        </motion.div>
                                   ))}
                              </div>
                         </div>
                    </section>

                    {/* Additional Information Section */}
                    <section id="additional-info" className="py-20">
                         <div className="container mx-auto px-4">
                              <div className="max-w-3xl mx-auto text-center mb-16">
                                   <Badge className="mb-4 bg-teal-500/10 text-teal-500 dark:bg-teal-400/10 dark:text-teal-400">
                                        Información Adicional
                                   </Badge>
                                   <h2 className="text-3xl font-bold mb-4">Detalles complementarios</h2>
                                   <p className="text-gray-600 dark:text-gray-300">Idiomas, ubicación y otros datos relevantes.</p>
                              </div>

                              <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
                                   <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                                        <CardContent className="p-6">
                                             <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                                                  <div className="w-8 h-8 rounded-full bg-teal-500/10 flex items-center justify-center">
                                                       <span className="text-teal-500 font-bold">🌍</span>
                                                  </div>
                                                  Idiomas
                                             </h3>
                                             <div className="space-y-4">
                                                  <div className="flex justify-between items-center">
                                                       <span className="font-medium">Español</span>
                                                       <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                                                            Nativo
                                                       </Badge>
                                                  </div>
                                                  <div className="flex justify-between items-center">
                                                       <span className="font-medium">Inglés</span>
                                                       <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                                                            Nivel Medio
                                                       </Badge>
                                                  </div>
                                             </div>
                                        </CardContent>
                                   </Card>

                                   <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                                        <CardContent className="p-6">
                                             <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                                                  <div className="w-8 h-8 rounded-full bg-indigo-500/10 flex items-center justify-center">
                                                       <span className="text-indigo-500 font-bold">📍</span>
                                                  </div>
                                                  Información Personal
                                             </h3>
                                             <div className="space-y-4">
                                                  <div className="flex justify-between items-center">
                                                       <span className="font-medium">Ubicación</span>
                                                       <span className="text-gray-600 dark:text-gray-300">Monzón, Huesca</span>
                                                  </div>
                                                  <div className="flex justify-between items-center">
                                                       <span className="font-medium">Permiso de conducir</span>
                                                       <Badge variant="outline" className="bg-gray-50 text-gray-700 border-gray-200">
                                                            Carné B
                                                       </Badge>
                                                  </div>
                                                  <div className="flex justify-between items-center">
                                                       <span className="font-medium">Disponibilidad</span>
                                                       <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                                                            Inmediata
                                                       </Badge>
                                                  </div>
                                             </div>
                                        </CardContent>
                                   </Card>
                              </div>
                         </div>
                    </section>

                    {/* Contact Section */}
                    <section id="contact" className="py-20 bg-gray-100 dark:bg-gray-900/50">
                         <div className="container mx-auto px-4">
                              <div className="max-w-3xl mx-auto text-center mb-16">
                                   <Badge className="mb-4 bg-teal-500/10 text-teal-500 dark:bg-teal-400/10 dark:text-teal-400">
                                        Contacto
                                   </Badge>
                                   <h2 className="text-3xl font-bold mb-4">¿Hablamos?</h2>
                                   <p className="text-gray-600 dark:text-gray-300">
                                        ¿Interesado en trabajar juntos o tienes alguna pregunta? ¡Contáctame!
                                   </p>
                              </div>

                              <div className="max-w-4xl mx-auto">
                                   <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 overflow-hidden">
                                        <div className="bg-gradient-to-br from-teal-500 to-indigo-500 p-12 text-white text-center relative">
                                             <h3 className="text-3xl font-semibold mb-6">Información de contacto</h3>
                                             <p className="mb-12 opacity-90 text-lg">
                                                  No dudes en contactarme por cualquiera de estos medios. ¡Estaré encantado de responder!
                                             </p>

                                             <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                                                  <a
                                                       href="mailto:cordobamataeric@gmail.com"
                                                       className="flex flex-col items-center gap-4 p-6 rounded-lg bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors group"
                                                  >
                                                       <div className="p-4 rounded-full bg-white/20 group-hover:bg-white/30 transition-colors">
                                                            <Mail size={32} />
                                                       </div>
                                                       <div>
                                                            <h4 className="font-semibold mb-1">Email</h4>
                                                            <span className="text-sm opacity-90">cordobamataeric@gmail.com</span>
                                                       </div>
                                                  </a>

                                                  <a
                                                       href="tel:+34634461950"
                                                       className="flex flex-col items-center gap-4 p-6 rounded-lg bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors group"
                                                  >
                                                       <div className="p-4 rounded-full bg-white/20 group-hover:bg-white/30 transition-colors">
                                                            <Phone size={32} />
                                                       </div>
                                                       <div>
                                                            <h4 className="font-semibold mb-1">Teléfono</h4>
                                                            <span className="text-sm opacity-90">634 461 950</span>
                                                       </div>
                                                  </a>

                                                  <a
                                                       href="https://github.com/EricCordobaDev"
                                                       target="_blank"
                                                       rel="noopener noreferrer"
                                                       className="flex flex-col items-center gap-4 p-6 rounded-lg bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors group"
                                                  >
                                                       <div className="p-4 rounded-full bg-white/20 group-hover:bg-white/30 transition-colors">
                                                            <Github size={32} />
                                                       </div>
                                                       <div>
                                                            <h4 className="font-semibold mb-1">GitHub</h4>
                                                            <span className="text-sm opacity-90">EricCordobaDev</span>
                                                       </div>
                                                  </a>

                                                  <a
                                                       href="https://www.linkedin.com/in/eric-córdoba-mata-4194b5368"
                                                       target="_blank"
                                                       rel="noopener noreferrer"
                                                       className="flex flex-col items-center gap-4 p-6 rounded-lg bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors group"
                                                  >
                                                       <div className="p-4 rounded-full bg-white/20 group-hover:bg-white/30 transition-colors">
                                                            <Linkedin size={32} />
                                                       </div>
                                                       <div>
                                                            <h4 className="font-semibold mb-1">LinkedIn</h4>
                                                            <span className="text-sm opacity-90">Eric Córdoba Mata</span>
                                                       </div>
                                                  </a>
                                             </div>
                                        </div>
                                   </Card>
                              </div>
                         </div>
                    </section>
               </main>

               {/* ElevenLabs ConvAI Widget */}
               <elevenlabs-convai agent-id="agent_6601k9atxe1aec5t0gf0d2ay6txm"></elevenlabs-convai>
               <script src="https://unpkg.com/@elevenlabs/convai-widget-embed" async type="text/javascript"></script>

               {/* Footer */}
               <footer className="py-8 border-t border-gray-200 dark:border-gray-800">
                    <div className="container mx-auto px-4">
                         <div className="flex flex-col md:flex-row justify-between items-center">
                              <div className="flex items-center gap-2 mb-4 md:mb-0">
                                   <div className="w-8 h-8 rounded-full bg-gradient-to-br from-teal-400 to-indigo-500 flex items-center justify-center text-white font-bold text-xs">
                                        EC
                                   </div>
                                   <span className="font-bold">Eric Córdoba</span>
                              </div>

                              <div className="text-gray-500 dark:text-gray-400 text-sm">
                                   © {new Date().getFullYear()} Eric Córdoba. Todos los derechos reservados.
                              </div>

                              <div className="flex gap-4 mt-4 md:mt-0">
                                   <a
                                        href="https://github.com/EricCordobaDev"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-gray-500 dark:text-gray-400 hover:text-teal-500 dark:hover:text-teal-400 transition-colors"
                                   >
                                        <Github size={18} />
                                   </a>
                                   <a
                                        href="https://www.linkedin.com/in/eric-córdoba-mata-4194b5368"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-gray-500 dark:text-gray-400 hover:text-teal-500 dark:hover:text-teal-400 transition-colors"
                                   >
                                        <Linkedin size={18} />
                                   </a>
                                   <a
                                        href="mailto:cordobamataeric@gmail.com"
                                        className="text-gray-500 dark:text-gray-400 hover:text-teal-500 dark:hover:text-teal-400 transition-colors"
                                   >
                                        <Mail size={18} />
                                   </a>
                              </div>
                         </div>
                    </div>
               </footer>
          </div>
     )
}
