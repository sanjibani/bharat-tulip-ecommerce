# 🌷 BHARAT TULIP

**🌍 Live Demo:** [https://bharat-tulip-ecommerce.vercel.app/](https://bharat-tulip-ecommerce.vercel.app/)

![Vibrant Home Page](docs/screenshots/home.png)

Bharat Tulip is a premium digital marketplace platform designed to empower India's finest artisans directly by connecting their authentic, handcrafted heritage treasures to a global audience.

## 🚀 What We've Built So Far (Demo Prototype)

This repository currently holds the **High-Fidelity Demo Prototype**, showcasing the core user flows, premium aesthetic, and functional requirements of the proposed platform. 

### Key Features Implemented:
*   **Vibrant, Luxury Design System:** A completely custom Vanilla CSS design system that utilizes rich, vibrant colors and elegant typography to elevate the presentation of traditional crafts. 
*   **Fully Responsive UI:** A React (Vite) application completely optimized for both mobile and desktop experiences, strictly adhering to WCAG 2.1 AA guidelines.
*   **Core Workflows:**
    *   **Home Page:** Immersive hero section, "Shop by Craft", curated collections, and an Artisan Spotlight.
    *   **Catalog Page:** Robust (mocked) filtering system by Craft Type, Region, and Price, alongside detailed product cards.
    *   **Artisans & About Us:** Dedicated spaces detailing the mission, values, and the real people behind the craft.
    *   **Seller Dashboard (IMS):** A mocked Inventory Management System (IMS) demonstrating how artisans can track active orders, total sales, revenue share, and stock alerts.

![Seller Dashboard](docs/screenshots/dashboard.png)

---

## 🏗️ Future Scope: The Main Application

The current prototype demonstrates the frontend look and feel. The **Main Production Application** will consist of a robust, scalable, and secure backend microservices architecture to process real transactions and manage live inventory.

### 1. High-Level Architecture

The production application will utilize a modern cloud-native architecture. 

```mermaid
graph TD
    Client[Consumer / Artisan Web & Mobile Apps] --> API[API Gateway / Load Balancer]
    
    subgraph Microservices
        API --> Auth[Authentication & User Service]
        API --> Product[Catalog & Inventory Service]
        API --> Order[Order & Payment Service]
        API --> Vendor[Artisan/Vendor Management]
    end
    
    subgraph Databases
        Auth --> DB1[(User Relational DB)]
        Product --> DB2[(Product/Search NoSQL DB)]
        Order --> DB3[(Transaction DB)]
        Vendor --> DB4[(Vendor DB)]
    end
    
    subgraph External Integrations
        Order --> PG[Payment Gateway - Stripe/Razorpay]
        Auth --> OAuth[Social Logins]
        Vendor --> Logistics[Logistics Providers]
    end
```

### 2. Security Posture

Security is paramount when handling e-commerce transactions and artisan data:
*   **Data Protection:** TLS for all data in transit. AES-256 encryption for data at rest (especially PII and financial records).
*   **Authentication & Authorization:** 
    *   Role-Based Access Control (RBAC) separating Customers, Artisans, and Platform Admins. 
    *   JWT-based stateless authentication.
*   **Compliance:** Adherence to data privacy regulations (e.g., DPDP Act, GDPR if operating globally) and GIGW 3.0 guidelines for government or partnered compliance.
*   **Fraud Prevention:** Rate-limiting on APIs, CAPTCHA on critical actions, and automated anomaly detection on transactions.

### 3. Social Media Integration

To drive global reach and engagement, the platform will deeply integrate with social networks:
*   **Seamless Onboarding:** One-click OAuth login via Google, Meta, and Apple.
*   **Social Commerce:** "Shop the Look" features integrating with Instagram Graph API and Facebook Shops, allowing direct purchases from social feeds.
*   **Artisan Storytelling:** Built-in sharing tools allowing consumers to easily share the rich heritage stories of the artisans they support to their networks.

### 4. Brand Collaborations & B2B Portals

Bharat Tulip will facilitate more than just D2C sales. It will act as a bridge for larger brand partnerships:
*   **Corporate Gifting Portals:** Dedicated wholesale/bulk order tiers for corporate gifting, complete with custom branding options.
*   **Brand Co-Creation:** A structured workflow allowing global fashion or home decor brands to collaborate with specific artisan clusters to create exclusive, co-branded collections.
*   **Transparent Supply Chain Tracking:** Brands will have access to verifiable tracking, showcasing the exact impact their collaboration had on the artisan community.

---

## 💻 Running the Demo Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/sanjibani/bharat-tulip-ecommerce.git
   ```
2. Navigate to the project directory:
   ```bash
   cd bharat-tulip-ecommerce
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
