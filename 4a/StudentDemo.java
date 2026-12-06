// File: StudentDemo.java

class Student {
    String name;
    int age;

    // Method to set student details
    void setDetails(String n, int a) {
        name = n;
        age = a;
    }

    // Method to display student details
    void displayDetails() {
        System.out.println("Name: " + name + ", Age: " + age);
    }
}

public class StudentDemo {
    public static void main(String[] args) {
        // Create objects of Student class
        Student s1 = new Student();
        Student s2 = new Student();

        // Set and display details
        s1.setDetails("Praneel", 22);
        s2.setDetails("Uday", 23);

        s1.displayDetails();
        s2.displayDetails();
    }
}
