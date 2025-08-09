"use client"

import { motion } from "framer-motion"
import { GraduationCap, Award } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export default function About() {
  return (
    <section id="about" className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
            About Me
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Get to know more about my background and journey
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="h-full">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <GraduationCap className="h-8 w-8 text-blue-500 mr-3" />
                    <h3 className="text-2xl font-semibold">Education</h3>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-lg font-medium">
                      B.E. in Computer Science & Engineering
                    </h4>
                    <p className="text-muted-foreground">Jadavpur University</p>
                    <p className="text-muted-foreground">2022 – 2026</p>
                    <div className="flex items-center mt-3">
                      <Award className="h-5 w-5 text-yellow-500 mr-2" />
                      <span className="font-medium">
                        CGPA: 7.76 (till 5th semester)
                      </span>
                    </div>
                    <h4 className="text-lg font-medium">
                      Senior Secondary School (CBSE)
                    </h4>
                    <p className="text-muted-foreground">DAV Public School, Dhori</p>
                    <p className="text-muted-foreground">2020 – 2022</p>
                    <div className="flex items-center mt-3">
                      <Award className="h-5 w-5 text-yellow-500 mr-2" />
                      <span className="font-medium">
                        Percentage: 95.40%
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="h-full">
                <CardContent className="p-6">
                  <h3 className="text-2xl font-semibold mb-4">My Journey</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    I am passionate about software engineering and
                    problem-solving. My journey in computer science has been
                    driven by curiosity and a constant desire to learn new
                    technologies. I enjoy tackling complex problems and building
                    solutions that make a difference. Whether it's developing
                    full-stack applications or solving algorithmic challenges, I
                    approach each project with enthusiasm and dedication to
                    continuous improvement.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
