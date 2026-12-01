import { Github, Linkedin, Mail } from '../components/Icons'

// ===== এখানে একবার তোমার আসল তথ্য দিলেই পুরো site-এ বসে যাবে =====
// খালি ('' বা null) রাখলে সেই link/button আপনাআপনি লুকিয়ে বা disabled থাকবে।
export const site = {
  name: 'Sumaiya Binti',
  title: 'ML Engineer | Software Engineering Student',
  email: 'akter241-35-129@diu.edu.bd',
  github: 'https://github.com/bintisumaiyaa-afk',
  linkedin: 'https://www.linkedin.com/in/sumaiya-binti-06739a371?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  cv: '/binti_cv.pdf',
  profileImage: '/images/profile.jpeg',
}

// শুধু যেগুলোর link দেওয়া আছে সেগুলোই দেখাবে
export const socials = [
  site.github && { label: 'GitHub', href: site.github, icon: Github },
  site.linkedin && { label: 'LinkedIn', href: site.linkedin, icon: Linkedin },
  site.email && { label: 'Email', href: `mailto:${site.email}`, icon: Mail },
].filter(Boolean)