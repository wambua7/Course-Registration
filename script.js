const courseCards = document.querySelectorAll(".course-card");
const viewButtons = document.querySelectorAll(".view-button");

const courseMessage = document.getElementById("courseMessage");

const registrationForm = document.getElementById("registrationForm");
const studentName = document.getElementById("studentName");
const studentEmail = document.getElementById("studentEmail");
const selectedCourse = document.getElementById("selectedCourse");

const courseName = document.getElementById("course")

const registrationMessage = document.getElementById("registrationMessage");

const Btn = document.getElementById("getCourse");

// Task 2: Event propagation

courseCards.forEach(function(card) {
card.addEventListener("click",(event) => {
    console.log("target:",event.target);
  console.log("currentTarget:", event.currentTarget);

   courseMessage.textContent = `You selected ${event.currentTarget.dataset.course}`

})  
})
// add event listener for different view course button
 viewButtons.forEach(function (button) {
button.addEventListener("click",(event) => {
    console.log("target:", event.target);
    console.log("currentTarget:", event.currentTarget);
    event.stopPropagation();
    courseMessage.textContent = `Course details are being reviewed ${event.currentTarget.dataset.course}`;

    })
 })

// Task 3: Prevent default form submission
registrationForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = studentName.value.trim();
    const email = studentEmail.value.trim();
    const course = selectedCourse.value;

    registrationMessage.textContent = "";

    if (!name || !email || !course) {
        registrationMessage.textContent = "Please complete all required fields before submitting.";
        return ;
    }

    registrationMessage.textContent = "Checking course availability...";

   
});

// Task 4: Callback function
function checkStudentDetails(name, email, callback) {
    const student = {
        name: name,
        email: email
    };
    callback(student);
}
checkStudentDetails( "Amina", "amina@example.com",function(student) {
    console.log(student);
})

// Task 5: Callback-based registration
function checkCourseAvailabilityCallback(course, onSuccess, onError) {
    setTimeout(() => {
        if (course === "React Fundamentals") {
            onError(`${course} is currently unavailable.`);
        } else {
            console.log(`[Callback] Course available: ${course}`);
            onSuccess(course);
        }
    }, 1000);
}

function registerStudentCallback(student, course, onSuccess, onError) {
    setTimeout(() => {
        if (!student || !student.name) {
            onError("Registration failed: missing student details.");
            return;
        }
        console.log(`[Callback] Student registered: ${student.name} (${course})`);
        onSuccess({ student, course });
    }, 1000);
}

function sendConfirmationCallback(registrationData, onSuccess, onError) {
    setTimeout(() => {
        if (!registrationData || !registrationData.student.email) {
            onError("Failed to send confirmation.");
            return;
        }
        const message = `Confirmation sent to ${registrationData.student.email} for ${registrationData.course}.`;
        console.log(`[Callback] ${message}`);
        onSuccess(message);
    }, 1000);
}

function registerWithCallbacks(student, course) {
    checkCourseAvailabilityCallback(
        course,
        (availableCourse) => {
            registerStudentCallback(
                student,
                availableCourse,
                (registrationData) => {
                    sendConfirmationCallback(
                        registrationData,
                        (confirmationMessage) => {
                            registrationMessage.textContent = confirmationMessage;
                        },
                        (confirmError) => {
                            registrationMessage.textContent = confirmError;
                        }
                    );
                },
                (registerError) => {
                    registrationMessage.textContent = registerError;
                }
            );
        },
        (availabilityError) => {
            registrationMessage.textContent = availabilityError;
        }
    );
}


// Task 6: Promise-based registration
function checkCourseAvailability(course) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (course === "React Fundamentals") {
                reject(new Error(`${course} is currently unavailable.`));
            } else {
                console.log(`Course available: ${course}`);
                resolve(course);
            }
        }, 1000);
    });
}

function registerStudent(student, course) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (!student.name || !student.email) {
                reject(new Error("Registration failed: invalid student details."));
            } else {
                console.log(`Student registered: ${student.name} for ${course}`);
                resolve({ student, course });
            }
        }, 1000);
    });
}

function sendConfirmation(registrationData) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (!registrationData.student.email) {
                reject(new Error("Confirmation failed: missing email address."));
            } else {
                const message = `Registration successful! Confirmation sent to ${registrationData.student.email} for ${registrationData.course}.`;
                console.log(message);
                resolve(message);
            }
        }, 1000);
    });
}

function registerWithPromises(student, course) {
    checkCourseAvailability(course)
        .then((availableCourse) => {
            registrationMessage.textContent = `Course available. Registering ${student.name}...`;
            return registerStudent(student, availableCourse);
        })
        .then((registrationData) => {
            registrationMessage.textContent = "Student registered. Sending confirmation...";
            return sendConfirmation(registrationData);
        })
        .then((confirmationMessage) => {
            registrationMessage.textContent = confirmationMessage;
        })
        .catch((error) => {
            console.error(error.message);
            registrationMessage.textContent = error.message;
        })
        .finally(() => {
            console.log("Registration process completed");
            completionMessage.textContent = "Registration process completed";
        });
}

// Task 7: Async/await registration

async function registerStudentAsync(student, course) {
    try {
        const availableCourse = await checkCourseAvailability(course);
        registrationMessage.textContent = `Course available. Registering ${student.name}...`;

        const registrationData = await registerStudent(student, availableCourse);
        registrationMessage.textContent = "Student registered. Sending confirmation...";

        const confirmationMessage = await sendConfirmation(registrationData);
        registrationMessage.textContent = confirmationMessage;
    } catch (error) {
        console.error(error.message);
        registrationMessage.textContent = error.message;
    } finally {
        console.log("Registration process completed");
        completionMessage.textContent = "Registration process completed";
    }
}
