import axios from 'axios';

const BASE_URL = "http://localhost:8080";

class StudentService {
    // Get all students
    getAllStudents() {
        return axios.get(`${BASE_URL}/sstud`);
    }

    // Get all courses (for the dropdown)
    getAllCourses() {
        return axios.get(`${BASE_URL}/course`);
    }

    // Save a new student
    saveStudent(student) {
        return axios.post(`${BASE_URL}/savestud`, student);
    }
    // Inside StudentService class
deleteStudent(id) {
    return axios.delete(BASE_URL + "/dltstudby/" + id);
}
}

export default new StudentService();