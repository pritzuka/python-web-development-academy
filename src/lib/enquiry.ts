export const WHATSAPP_NUMBER = '919447153907';
export const courses = [
  { title: 'Python Fundamentals', category: 'Programming', description: 'Build a strong foundation in Python with practical examples, hands-on exercises and real-world projects.', icon: 'python', tone: 'blue' },
  { title: 'Artificial Intelligence & AI Tools', category: 'Artificial Intelligence', description: 'Discover the possibilities of AI. Explore powerful tools and learn to use them in your everyday work.', icon: 'ai', tone: 'violet' },
  { title: 'Prompt Engineering', category: 'Artificial Intelligence', description: 'Get more from AI with effective prompts, creative techniques and practical problem-solving.', icon: 'prompt', tone: 'amber' },
  { title: 'App Development', category: 'Development', description: 'Turn your ideas into applications. Explore mobile development through hands-on learning.', icon: 'app', tone: 'teal' },
  { title: 'Data Science Fundamentals', category: 'Data & Analytics', description: 'Make sense of data with the fundamentals of analysis, visualisation and practical problem-solving.', icon: 'data', tone: 'blue' },
  { title: 'Digital Marketing', category: 'Marketing', description: 'Explore social media, SEO and digital strategies to help businesses connect with their audience.', icon: 'marketing', tone: 'rose' },
  { title: 'Game Development', category: 'Development', description: 'Bring interactive worlds to life. Explore the fundamentals, tools and techniques of game development.', icon: 'game', tone: 'violet' },
] as const;
export type Enquiry = { name: string; mobile: string; email: string; course: string; status: string; level: string; message: string };
export function whatsappUrl(message: string) { return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`; }
export function courseUrl(course: string) { return whatsappUrl(`Hello Tekzbyte Learnz Team! I would like to enquire about ${course}. Please share the available course details and further information. Thank you!`); }
export function validateEnquiry(data: Enquiry): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!data.name.trim()) errors['name'] = 'Please enter your full name.';
  if (!/^\+?[\d\s()-]{7,20}$/.test(data.mobile.trim()) || data.mobile.replace(/\D/g, '').length < 7) errors['mobile'] = 'Please enter a valid mobile number.';
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors['email'] = 'Please enter a valid email address.';
  if (!data.status) errors['status'] = 'Please select your current status.';
  return errors;
}
export function enquiryUrl(data: Enquiry) {
  return whatsappUrl(`Hello Tekzbyte Learnz Team!\n\nI would like to enquire about your courses.\n\nName: ${data.name.trim()}\nMobile: ${data.mobile.trim()}\nEmail: ${data.email || 'Not provided'}\nInterested Course: ${data.course || 'Other / Not Sure Yet'}\nCurrent Status: ${data.status}\nLearning Level: ${data.level || 'Not specified'}\n\nAdditional Message: ${data.message || 'None'}\n\nPlease share the available course details and further information.\n\nThank you!`);
}
