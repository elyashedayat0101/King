import { pgTable, serial, text, integer, boolean, timestamp, jsonb, numeric } from "drizzle-orm/pg-core";

export const children = pgTable("children", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  family: text("family").notNull(),
  age: integer("age").notNull(),
  classroom: text("classroom").notNull(),
  branch: text("branch").notNull(),
  status: text("status").notNull().default("active"),
  avatar: text("avatar"),
  parentName: text("parent_name").notNull(),
  phone: text("phone").notNull(),
  allergies: text("allergies"),
  enrolledAt: text("enrolled_at").notNull(),
});

export const attendance = pgTable("attendance", {
  id: serial("id").primaryKey(),
  childId: integer("child_id").notNull().references(() => children.id),
  date: text("date").notNull(),
  status: text("status").notNull(),
  checkIn: text("check_in"),
  checkOut: text("check_out"),
});

export const dailyReports = pgTable("daily_reports", {
  id: serial("id").primaryKey(),
  childId: integer("child_id").notNull().references(() => children.id),
  date: text("date").notNull(),
  mood: text("mood").notNull(),
  meal: text("meal").notNull(),
  sleep: text("sleep").notNull(),
  hygiene: text("hygiene").notNull(),
  activities: text("activities").notNull(),
  note: text("note").notNull(),
  teacher: text("teacher").notNull(),
  status: text("status").notNull().default("published"),
});

export const messages = pgTable("messages", {
  id: serial("id").primaryKey(),
  sender: text("sender").notNull(),
  role: text("role").notNull(),
  text: text("text").notNull(),
  time: text("time").notNull(),
  read: boolean("read").notNull().default(false),
});

export const invoices = pgTable("invoices", {
  id: serial("id").primaryKey(),
  childId: integer("child_id").notNull().references(() => children.id),
  title: text("title").notNull(),
  amount: integer("amount").notNull(),
  dueDate: text("due_date").notNull(),
  status: text("status").notNull(),
  paidAt: text("paid_at"),
});

export const events = pgTable("events", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  date: text("date").notNull(),
  time: text("time").notNull(),
  location: text("location").notNull(),
  category: text("category").notNull(),
  description: text("description").notNull(),
  color: text("color").notNull().default("green"),
});

export const tasks = pgTable("tasks", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  subtitle: text("subtitle").notNull(),
  time: text("time").notNull(),
  done: boolean("done").notNull().default(false),
  type: text("type").notNull(),
});

export const announcements = pgTable("announcements", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  body: text("body").notNull(),
  tag: text("tag").notNull(),
  time: text("time").notNull(),
  important: boolean("important").notNull().default(false),
});

export const milestones = pgTable("milestones", {
  id: serial("id").primaryKey(),
  childId: integer("child_id").notNull().references(() => children.id),
  title: text("title").notNull(),
  category: text("category").notNull(),
  date: text("date").notNull(),
  description: text("description").notNull(),
  progress: integer("progress").notNull().default(0),
});

export const memories = pgTable("memories", {
  id: serial("id").primaryKey(),
  childId: integer("child_id").notNull().references(() => children.id),
  title: text("title").notNull(),
  date: text("date").notNull(),
  image: text("image").notNull(),
  category: text("category").notNull(),
});

export const incidents = pgTable("incidents", {
  id: serial("id").primaryKey(),
  childId: integer("child_id").references(() => children.id),
  title: text("title").notNull(),
  description: text("description").notNull(),
  severity: text("severity").notNull(),
  status: text("status").notNull().default("open"),
  time: text("time").notNull(),
});

export const staff = pgTable("staff", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  role: text("role").notNull(),
  classroom: text("classroom"),
  status: text("status").notNull(),
  shift: text("shift").notNull(),
});

export const enrollmentRequests = pgTable("enrollment_requests", {
  id: serial("id").primaryKey(),
  childName: text("child_name").notNull(),
  parentName: text("parent_name").notNull(),
  phone: text("phone").notNull(),
  classroom: text("classroom").notNull(),
  status: text("status").notNull().default("new"),
  date: text("date").notNull(),
});

export const auditLogs = pgTable("audit_logs", {
  id: serial("id").primaryKey(),
  action: text("action").notNull(),
  detail: text("detail").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  payload: jsonb("payload"),
});

export const sharedLinks = pgTable("shared_links", {
  id: serial("id").primaryKey(),
  resourceType: text("resource_type").notNull(),
  resourceId: integer("resource_id").notNull(),
  token: text("token").notNull().unique(),
  title: text("title").notNull(),
  createdBy: text("created_by").notNull().default("مدیر مهد"),
  expiresAt: timestamp("expires_at"),
  active: boolean("active").notNull().default(true),
  viewCount: integer("view_count").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
