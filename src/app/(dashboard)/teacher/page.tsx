"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface Class {
  id: string;
  name: string;
  code: string;
  studentCount: number;
  createdAt: string;
}

interface Student {
  id: string;
  name: string;
  points: number;
  lessonsCompleted: number;
}

export default function TeacherDashboard() {
  // TODO: Replace with Convex query to fetch real classes
  const [classes] = useState<Class[]>([]);

  const [selectedClass, setSelectedClass] = useState<Class | null>(
    classes[0] || null
  );
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newClassName, setNewClassName] = useState("");

  // TODO: Replace with Convex query to fetch real students for selected class
  const students: Student[] = [];

  const handleCreateClass = (e: React.FormEvent) => {
    e.preventDefault();
    if (newClassName.trim()) {
      // TODO: Call Convex function to create class
      setNewClassName("");
      setShowCreateForm(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Top Navbar */}
      <nav className="sticky top-0 z-40 bg-card border-b border-border shadow-sm">
        <div className="px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Teacher Dashboard</h1>
            <p className="text-sm text-muted-foreground mt-1">Manage your classes and monitor student progress</p>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon">
              🔔
            </Button>
            <Button variant="ghost" size="icon">
              ⚙️
            </Button>

            <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-linear-to-br from-blue-500 to-purple-600 text-white font-bold text-sm cursor-pointer hover:opacity-90 transition-opacity duration-200">
              AJ
            </div>
          </div>
        </div>
      </nav>

      <div className="p-8">
        {/* Header */}
        <div className="mb-8"></div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sidebar - Classes */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-sm border border-border shadow-sm overflow-hidden">
              {/* Header */}
              <div className="bg-muted px-6 py-4 border-b border-border">
                <h2 className="font-bold text-foreground">Your Classes</h2>
              </div>

              {/* Classes List */}
              <div className="divide-y divide-border">
                {classes.map((cls) => (
                  <Button
                    key={cls.id}
                    variant="ghost"
                    onClick={() => setSelectedClass(cls)}
                    className={`w-full text-left px-6 py-4 h-auto justify-start transition-all rounded-none ${
                      selectedClass?.id === cls.id
                        ? "bg-indigo-50 border-l-4 border-indigo-500"
                        : ""
                    }`}
                  >
                    <div>
                      <p className="font-semibold text-foreground">{cls.name}</p>
                      <p className="text-sm text-muted-foreground">
                        Code: {cls.code} • {cls.studentCount} students
                      </p>
                    </div>
                  </Button>
                ))}
              </div>

              {/* Create Class Form */}
              {showCreateForm ? (
                <div className="p-6 border-t border-border space-y-3">
                  <input
                    type="text"
                    value={newClassName}
                    onChange={(e) => setNewClassName(e.target.value)}
                    placeholder="Class name..."
                    className="w-full px-3 py-2 border border-border rounded-sm focus:outline-none focus:border-indigo-500"
                  />
                  <div className="flex gap-2">
                    <Button
                      onClick={handleCreateClass}
                      variant="primary"
                      className="flex-1"
                    >
                      Create
                    </Button>
                    <Button
                      onClick={() => setShowCreateForm(false)}
                      variant="outline"
                      className="flex-1"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <Button
                  variant="ghost"
                  onClick={() => setShowCreateForm(true)}
                  className="w-full px-6 py-3 border-t border-border text-indigo-600 font-medium hover:bg-indigo-50 rounded-none"
                >
                  + Create New Class
                </Button>
              )}
            </div>
          </div>

          {/* Main Content - Class Details */}
          <div className="lg:col-span-2">
            {selectedClass ? (
              <div className="space-y-6">
                {/* Class Info Card */}
                <div className="bg-card rounded-sm border border-border shadow-sm p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h2 className="text-2xl font-bold text-foreground">
                        {selectedClass.name}
                      </h2>
                      <p className="text-muted-foreground mt-1">
                        Created on {new Date(selectedClass.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-3xl font-bold text-indigo-600">
                        {selectedClass.studentCount}
                      </p>
                      <p className="text-sm text-muted-foreground">Students</p>
                    </div>
                  </div>

                  {/* Class Code */}
                  <div className="mt-6 pt-6 border-t border-border">
                    <p className="text-sm font-medium text-card-foreground mb-2">Class Code</p>
                    <div className="flex items-center gap-2">
                      <code className="flex-1 px-4 py-2 bg-muted rounded-sm font-mono font-bold text-lg">
                        {selectedClass.code}
                      </code>
                      <Button variant="outline">
                        Copy
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">
                      Share this code with students to join the class
                    </p>
                  </div>
                </div>

                {/* Students Leaderboard */}
                <div className="bg-card rounded-sm border border-border shadow-sm overflow-hidden">
                  {/* Header */}
                  <div className="bg-muted px-6 py-4 border-b border-border">
                    <h3 className="font-bold text-foreground">Student Progress</h3>
                    <p className="text-card-foreground text-sm mt-1">
                      {students.length} students in this class
                    </p>
                  </div>

                  {/* Students Table */}
                  <div className="divide-y divide-border overflow-x-auto">
                    {students.length > 0 ? (
                      <div>
                        {/* Header Row */}
                        <div className="px-6 py-3 bg-muted border-b border-border grid grid-cols-4 gap-4 text-sm font-semibold text-card-foreground">
                          <div>Student</div>
                          <div className="text-right">Lessons</div>
                          <div className="text-right">Points</div>
                          <div className="text-center">Actions</div>
                        </div>

                        {/* Student Rows */}
                        {students.map((student) => (
                          <div
                            key={student.id}
                            className="px-6 py-4 grid grid-cols-4 gap-4 items-center hover:bg-muted/30 transition-colors"
                          >
                            <div className="font-medium text-foreground">
                              {student.name}
                            </div>
                            <div className="text-right text-card-foreground">
                              {student.lessonsCompleted}
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-indigo-600">
                                {student.points}
                              </p>
                            </div>
                            <div className="text-center">
                              <Button
                                variant="outline"
                                size="sm"
                                className="bg-amber-100 hover:bg-amber-200 text-amber-800 border-amber-300"
                              >
                                Award Points
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="px-6 py-12 text-center text-muted-foreground">
                        No students in this class yet
                      </div>
                    )}
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-2 gap-4">
                  <Button variant="outline">
                    📊 View Analytics
                  </Button>
                  <Button variant="outline">
                    📬 Send Message
                  </Button>
                </div>
              </div>
            ) : (
              <div className="bg-card rounded-sm shadow-lg border border-border p-12 text-center">
                <p className="text-muted-foreground mb-4">No classes yet</p>
                <Button
                  variant="primary"
                  onClick={() => setShowCreateForm(true)}
                >
                  Create Your First Class
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
