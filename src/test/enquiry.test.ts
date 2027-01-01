import { describe, expect, it } from 'vitest';
import { courses, courseUrl, enquiryUrl, validateEnquiry, type Enquiry } from '@/lib/enquiry';
const sample: Enquiry = { name: 'Alex Learner', mobile: '+91 9876543210', email: 'alex@example.com', course: 'Python Fundamentals', status: 'College Student', level: 'Complete Beginner', message: 'Interested in hands-on projects & learning.' };
describe('Course requirements', () => {
  it('omits Web Development from the selectable and featured catalogue', () => expect(courses.some(c => c.title.toString() === 'Web Development')).toBe(false));
  it('uses Python Fundamentals', () => expect(courses.map(c => c.title)).toContain('Python Fundamentals'));
  it('uses Data Science Fundamentals', () => expect(courses.map(c => c.title)).toContain('Data Science Fundamentals'));
});
describe('WhatsApp enquiries', () => {
  it('requires a name', () => expect(validateEnquiry({ ...sample, name: ' ' })['name']).toBeTruthy());
  it('requires a valid mobile number', () => expect(validateEnquiry({ ...sample, mobile: 'abc123' })['mobile']).toBeTruthy());
  it('requires current status', () => expect(validateEnquiry({ ...sample, status: '' })['status']).toBeTruthy());
  it('allows optional email and message', () => expect(validateEnquiry({ ...sample, email: '', message: '' })).toEqual({}));
  it('rejects invalid optional email', () => expect(validateEnquiry({ ...sample, email: 'invalid' })['email']).toBeTruthy());
  it('includes all details in an encoded message to the owner number', () => { const url = new URL(enquiryUrl(sample)); expect(url.pathname).toBe('/919447153907'); for (const value of Object.values(sample)) expect(url.searchParams.get('text')).toContain(value); });
  it('includes the specific course in every course enquiry', () => { for (const course of courses) { const url = new URL(courseUrl(course.title)); expect(url.pathname).toBe('/919447153907'); expect(url.searchParams.get('text')).toContain(course.title); } });
});
