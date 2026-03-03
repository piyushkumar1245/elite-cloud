import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const minecraftPlans = [
  { name: "Dirt Plan", cpu: "100% CPU", ram: "2GB RAM", storage: "10GB SSD", price: "₹25/month" },
  { name: "Stone Plan", cpu: "100% CPU", ram: "4GB RAM", storage: "20GB SSD", price: "₹50/month" },
  { name: "Iron Plan", cpu: "200% CPU", ram: "8GB RAM", storage: "30GB SSD", price: "₹100/month" },
  { name: "Redstone Plan", cpu: "300% CPU", ram: "16GB RAM", storage: "40GB SSD", price: "₹150/month" },
  { name: "Gold Plan", cpu: "400% CPU", ram: "20GB RAM", storage: "40GB SSD", price: "₹210/month" },
  { name: "Emerald Plan", cpu: "550% CPU", ram: "32GB RAM", storage: "50GB SSD", price: "₹350/month" },
  { name: "Netherite Plan", cpu: "700% CPU", ram: "64GB RAM", storage: "60GB SSD", price: "₹500/month" },
  { name: "☁️ Elite Cloud Plan", cpu: "Unlimited CPU", ram: "Unlimited RAM", storage: "Unlimited Storage", price: "₹1200/month" },
];

const vpsPlans = [
  { category: "Intel Gold 6338", specs: "4 vC | 16GB DDR4 | 64GB NVMe", price: "₹550/month" },
  { category: "Intel Gold 6338", specs: "8 vC | 32GB DDR4 | 128GB NVMe", price: "₹750/month" },
  { category: "Intel Gold 6338", specs: "8 vC | 64GB DDR4 | 256GB NVMe", price: "₹1050/month" },
  { category: "Intel Platinum 8375C", specs: "4 vC | 16GB DDR4 | 64GB NVMe", price: "₹650/month" },
  { category: "Intel Platinum 8375C", specs: "8 vC | 32GB DDR4 | 128GB NVMe", price: "₹850/month" },
  { category: "Intel Platinum 8375C", specs: "8 vC | 64GB DDR4 | 256GB NVMe", price: "₹1200/month" },
  { category: "Xeon Platinum 8468 (MAX Performance)", specs: "4 vC | 16GB DDR5 | 64GB NVMe", price: "₹760/month" },
  { category: "Xeon Platinum 8468 (MAX Performance)", specs: "8 vC | 32GB DDR5 | 128GB NVMe", price: "₹960/month" },
  { category: "Xeon Platinum 8468 (MAX Performance)", specs: "8 vC | 64GB DDR5 | 256GB NVMe", price: "₹1380/month" },
];

export default function EliteCloudWebsite() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 to-black text-white p-6">
      {/* Hero */}
      <section className="text-center py-16">
        <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-5xl font-bold">
          Elite Cloud
        </motion.h1>
        <p className="text-gray-400 mt-4 text-lg max-w-2xl mx-auto">
          Premium Minecraft & VPS Hosting in Mumbai, India. High performance servers with powerful DDoS protection.
        </p>
        <Button className="mt-6 rounded-2xl px-8 py-6 text-lg">
          Create Ticket To Buy
        </Button>
      </section>

      {/* Minecraft Plans */}
      <section className="py-12">
        <h2 className="text-3xl font-semibold text-center mb-10">Minecraft Hosting Plans</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {minecraftPlans.map((plan, index) => (
            <motion.div key={index} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: index * 0.05 }}>
              <Card className="rounded-2xl bg-gray-900 shadow-xl hover:scale-105 transition-transform">
                <CardContent className="p-6 space-y-3">
                  <h3 className="text-2xl font-bold">{plan.name}</h3>
                  <p className="text-gray-300">{plan.cpu}</p>
                  <p className="text-gray-300">{plan.ram}</p>
                  <p className="text-gray-300">{plan.storage}</p>
                  <p className="text-xl font-semibold">{plan.price}</p>
                  <Button className="w-full rounded-xl mt-3">Buy Now</Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* VPS Plans */}
      <section className="py-16">
        <h2 className="text-3xl font-semibold text-center mb-10">VPS Hosting Plans</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {vpsPlans.map((plan, index) => (
            <Card key={index} className="rounded-2xl bg-gray-900 shadow-xl hover:scale-105 transition-transform">
              <CardContent className="p-6 space-y-3">
                <h3 className="text-xl font-bold">{plan.category}</h3>
                <p className="text-gray-300">{plan.specs}</p>
                <p className="text-xl font-semibold">{plan.price}</p>
                <Button className="w-full rounded-xl mt-3">Create Ticket</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-16 text-center">
        <h2 className="text-3xl font-semibold mb-8">Our Features</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="bg-gray-900 rounded-2xl">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold">100% Uptime Guarantee</h3>
            </CardContent>
          </Card>
          <Card className="bg-gray-900 rounded-2xl">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold">L3/L4 & Layer 7 DDoS Protection</h3>
            </CardContent>
          </Card>
          <Card className="bg-gray-900 rounded-2xl">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold">No Data Loss Guarantee</h3>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Custom Pricing */}
      <section className="py-12 text-center">
        <h2 className="text-3xl font-semibold mb-6">Custom Add-ons</h2>
        <p className="text-gray-400">₹20 per GB RAM</p>
        <p className="text-gray-400">₹40 per CPU Core</p>
        <p className="text-gray-400">₹15 per GB Disk</p>
      </section>

      {/* Footer */}
      <footer className="text-center py-8 border-t border-gray-800">
        <p className="text-gray-500">Location: Mumbai, India</p>
        <p className="text-gray-600 mt-2">© {new Date().getFullYear()} Elite Cloud. All rights reserved.</p>
      </footer>
    </div>
  );
}
