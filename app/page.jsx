"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dumbbell, Phone, Mail, Instagram } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">

      {/* HERO */}
      <section className="bg-black text-white py-20 px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center"
        >
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              HEAVEN FITNESS BY SAI
            </h1>
            <p className="text-lg mb-6">
              Online & Offline Personal Training <br />
              Fat Loss • Muscle Gain • PCOS • Special Populations
            </p>
            <Button
              className="text-lg px-6 py-3 rounded-2xl"
              onClick={() =>
                window.open("https://wa.me/917386613848", "_blank")
              }
            >
              Book Now
            </Button>
          </div>
          <div className="flex justify-center">
            <Dumbbell size={120} />
          </div>
        </motion.div>
      </section>

      {/* ABOUT */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">About Me</h2>
          <p className="text-lg text-gray-700">
            I am Sai, a <strong>Certified Personal Trainer</strong> and
            <strong> Certified PCOS Nutrition Mastery Coach</strong>.
            <br /><br />
            I help people achieve sustainable fat loss, muscle gain, and hormonal
            balance through science-based training, nutrition, and lifestyle coaching.
          </p>
        </div>
      </section>

      {/* PROGRAMS */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-10 text-center">
            Coaching Programs
          </h2>

          <div className="grid md:grid-cols-3 gap-6">

            <Card className="rounded-2xl shadow-md">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">
                  Fat Loss Transformation
                </h3>
                <ul className="list-disc pl-4 text-gray-700 text-sm mb-4">
                  <li>Workout + Diet Plan</li>
                  <li>Weekly Check-ins</li>
                  <li>Online & Offline</li>
                </ul>
                <p className="font-bold">₹8,000 / month</p>
              </CardContent>
            </Card>

            <Card className="rounded-2xl shadow-md">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">
                  Muscle Gain & Strength
                </h3>
                <ul className="list-disc pl-4 text-gray-700 text-sm mb-4">
                  <li>Hypertrophy Training</li>
                  <li>Strength Progression</li>
                  <li>Nutrition Support</li>
                </ul>
                <p className="font-bold">₹9,000 / month</p>
              </CardContent>
            </Card>

            <Card className="rounded-2xl shadow-md">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">
                  PCOS & Special Population
                </h3>
                <ul className="list-disc pl-4 text-gray-700 text-sm mb-4">
                  <li>Hormone-Friendly Diet</li>
                  <li>Low Impact Training</li>
                  <li>Lifestyle Coaching</li>
                </ul>
                <p className="font-bold">₹10,000 / month</p>
              </CardContent>
            </Card>

          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-6">Contact</h2>
        <div className="flex flex-col md:flex-row justify-center gap-6">
          <div className="flex items-center gap-2 justify-center">
            <Phone /> 7386613848
          </div>
          <div className="flex items-center gap-2 justify-center">
            <Mail /> saikumarbisayi@gmail.com
          </div>
          <div className="flex items-center gap-2 justify-center">
            <Instagram /> @heavenfitnessbysai
          </div>
        </div>
      </section>

      <footer className="bg-black text-white text-center py-6">
        © 2026 Heaven Fitness by Sai
      </footer>
    </div>
  );
}grid-cols-2
