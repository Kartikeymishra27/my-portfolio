# Personal Portfolio Website

## Project Title and Objective
**Personal Portfolio Website**

The objective of this project is to create a simple personal website to showcase my introduction, skills, education, achievements, and contact details.

## Technologies and AWS Services Used
- HTML – website structure
- CSS – design and responsive layout
- JavaScript – menu, navigation highlighting, and contact form validation
- AWS S3 – hosting the static website

## Main Features
- Home and About sections
- Skills and Education sections
- Achievements section
- Responsive navigation menu
- Contact form with input validation
- Dark theme based on the visitor's system settings
- Footer with GitHub link and current year

## How to Run the Project Locally
1. Download or clone the project.
2. Keep `index.html`, `style.css`, and `script.js` in the same folder.
3. Open `index.html` in a web browser.

## Screenshots or a Short Demo
![alt text](image.png)
![alt text](image-1.png)
![alt text](image-2.png)

## Deployment Instructions and Limitations
### Deployment on AWS S3
1. Create an S3 bucket in AWS.
2. Upload `index.html`, `style.css`, and `script.js`.
3. Enable static website hosting in the bucket properties.
4. Set `index.html` as the index document.
5. Configure the bucket policy or access settings to allow website access.
6. Open the website using the S3 website endpoint.

### Limitations
- The contact form uses `mailto:` to open the visitor's email app; it does not send messages through a backend.
- The email address in `script.js` must be replaced with a real email address.
- S3 static hosting does not provide backend functionality.

## Future Improvements
- Add more projects.
- Add a working backend for the contact form.
- Improve the portfolio with more interactive features.
- Add a custom domain and HTTPS.
