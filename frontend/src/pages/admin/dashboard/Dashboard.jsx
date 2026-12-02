
import { motion } from "framer-motion";
import {
  Package, Layers3, Tags, MessageSquare,
  ArrowUpRight, Plus, Clock3, CheckCircle2,
  TrendingUp, MoreHorizontal
} from "lucide-react";
import "./Dashboard.css";

const stats = [
  {
    title: "Total Products",
    value: "48",
    change: "Catalogue overview",
    icon: Package,
    color: "orange",
  },
  {
    title: "Categories",
    value: "08",
    change: "Product categories",
    icon: Layers3,
    color: "blue",
  },
  {
    title: "Brands",
    value: "12",
    change: "Partner brands",
    icon: Tags,
    color: "purple",
  },
  {
    title: "New Enquiries",
    value: "16",
    change: "Awaiting response",
    icon: MessageSquare,
    color: "green",
  },
];

const enquiries = [
  { name: "Arun Kumar", business: "ABC Bakery", product: "Whipping Cream", date: "Today, 10:30 AM", status: "New" },
  { name: "Priya S", business: "Sweet Studio", product: "Dark Chocolate", date: "Today, 09:15 AM", status: "Contacted" },
  { name: "Rajesh M", business: "Hotel Royal", product: "Paneer", date: "Yesterday", status: "New" },
  { name: "Karthik", business: "Cake World", product: "Butter", date: "Yesterday", status: "Converted" },
];

export default function Dashboard() {
  const admin = JSON.parse(localStorage.getItem("adminUser") || "{}");

  return (
    <div className="dashboard-page">
      <div className="dashboard-welcome">
        <div>
          <span className="dashboard-kicker">OVERVIEW / DASHBOARD</span>
          <h1>Good morning, {admin.name || "Admin"} 👋</h1>
          <p>Here's what's happening with your business today.</p>
        </div>
        <div className="dashboard-date">
          <Clock3 size={16} />
          {new Date().toLocaleDateString("en-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </div>
      </div>

      <section className="stats-grid">
        {stats.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <motion.article
              className="stat-card"
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
            >
              <div className="stat-top">
                <span>{stat.title}</span>
                <div className={`stat-icon ${stat.color}`}>
                  <Icon size={20} />
                </div>
              </div>
              <strong className="stat-value">{stat.value}</strong>
              <span className="stat-caption">{stat.change}</span>
            </motion.article>
          );
        })}
      </section>

      <section className="dashboard-main-grid">
        <div className="dashboard-panel enquiries-panel">
          <div className="panel-heading">
            <div>
              <h2>Recent enquiries</h2>
              <p>Latest customer requests</p>
            </div>
            <a href="/admin/enquiries">View all <ArrowUpRight size={15} /></a>
          </div>

          <div className="enquiry-table-wrap">
            <table className="enquiry-table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Product</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {enquiries.map((item) => (
                  <tr key={`${item.name}-${item.product}`}>
                    <td>
                      <strong>{item.name}</strong>
                      <small>{item.business}</small>
                    </td>
                    <td>{item.product}</td>
                    <td>{item.date}</td>
                    <td>
                      <span className={`enquiry-status ${item.status.toLowerCase()}`}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="dashboard-panel quick-panel">
          <div className="panel-heading">
            <div>
              <h2>Quick actions</h2>
              <p>Manage your catalogue</p>
            </div>
            <MoreHorizontal size={20} />
          </div>

          <a className="quick-action" href="/admin/products/new">
            <div className="quick-icon orange"><Plus /></div>
            <div><strong>Add new product</strong><small>Create a catalogue item</small></div>
            <ArrowUpRight size={16} />
          </a>

          <a className="quick-action" href="/admin/categories">
            <div className="quick-icon blue"><Layers3 /></div>
            <div><strong>Manage categories</strong><small>Organise your products</small></div>
            <ArrowUpRight size={16} />
          </a>

          <a className="quick-action" href="/admin/brands">
            <div className="quick-icon purple"><Tags /></div>
            <div><strong>Manage brands</strong><small>Update brand information</small></div>
            <ArrowUpRight size={16} />
          </a>

          <a className="quick-action" href="/admin/enquiries">
            <div className="quick-icon green"><MessageSquare /></div>
            <div><strong>View enquiries</strong><small>Follow up with customers</small></div>
            <ArrowUpRight size={16} />
          </a>
        </div>
      </section>

      <section className="dashboard-bottom-grid">
        <div className="dashboard-panel performance-panel">
          <div className="panel-heading">
            <div>
              <h2>Business activity</h2>
              <p>Enquiry performance overview</p>
            </div>
            <span className="demo-label">DEMO DATA</span>
          </div>
          <div className="activity-placeholder">
            <TrendingUp size={30} />
            <strong>Activity analytics coming soon</strong>
            <span>We'll show enquiry trends and conversions here once analytics APIs are connected.</span>
          </div>
        </div>

        <div className="dashboard-panel checklist-panel">
          <div className="panel-heading">
            <div>
              <h2>Getting started</h2>
              <p>Admin setup checklist</p>
            </div>
          </div>
          <div className="setup-item">
            <CheckCircle2 />
            <span>Admin account created</span>
          </div>
          <div className="setup-item">
            <CheckCircle2 />
            <span>Backend API configured</span>
          </div>
          <div className="setup-item pending">
            <Clock3 />
            <span>Add your product catalogue</span>
          </div>
          <div className="setup-item pending">
            <Clock3 />
            <span>Configure business contact details</span>
          </div>
        </div>
      </section>
    </div>
  );
}
