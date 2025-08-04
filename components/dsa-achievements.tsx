"use client"

import { motion } from "framer-motion"
import { Trophy, Code2, Target } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function DSAAchievements() {
  return (
    <section id="dsa" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
            DSA & Achievements
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            My problem-solving journey and competitive programming achievements
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <Card className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border-blue-500/20">
              <CardContent className="p-8">
                <div className="flex items-center justify-center mb-6">
                  <Trophy className="h-12 w-12 text-yellow-500 mr-4" />
                  <div className="text-left">
                    <h3 className="text-2xl font-bold">450+ Problems Solved</h3>
                    <p className="text-muted-foreground">Across LeetCode and CodeChef platforms</p>
                  </div>
                </div>
                <p className="text-lg text-muted-foreground mb-8">
                  Solved 450+ DSA problems on LeetCode and CodeChef, demonstrating strong problem-solving skills and
                  algorithmic thinking. Consistently practicing and improving my competitive programming abilities.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button asChild className="bg-orange-500 hover:bg-orange-600">
                      <Link href="https://leetcode.com/u/manoj_kr24/" target="_blank" rel="noopener noreferrer">
                        <Code2 className="mr-2 h-4 w-4" />
                        LeetCode Profile
                      </Link>
                    </Button>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button asChild variant="outline">
                      <Link href="https://www.codechef.com/users/manoj_kr24" target="_blank" rel="noopener noreferrer">
                        <Target className="mr-2 h-4 w-4" />
                        CodeChef Profile
                      </Link>
                    </Button>
                  </motion.div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
