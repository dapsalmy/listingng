# Listing NG - Complete Classifieds Ads Website

A modern, full-featured classifieds marketplace platform built for Nigeria. Buy and sell anything from cars to properties, electronics, and more.

## Features

### Core Features
- ✅ **User Authentication** - Email/password and Google OAuth integration
- ✅ **Ad Management** - Post, edit, and manage classifieds ads
- ✅ **Advanced Search** - Filter by category, location, price range, and condition
- ✅ **Categories & Subcategories** - Organized browsing experience
- ✅ **Image Upload** - Cloudinary integration for fast, reliable image hosting
- ✅ **Messaging System** - Direct communication between buyers and sellers
- ✅ **User Dashboard** - Manage ads, favorites, and messages
- ✅ **Admin Panel** - Content moderation and platform management
- ✅ **Location-Based Browsing** - Filter by Nigerian states and cities
- ✅ **Featured Ads** - Premium listing options
- ✅ **Responsive Design** - Mobile-first, works on all devices
- ✅ **SEO Optimized** - Sitemaps, metadata, and structured data

### Tech Stack

**Frontend**
- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS
- Lucide Icons

**Backend**
- Next.js API Routes
- NextAuth.js for authentication
- Prisma ORM
- PostgreSQL database

**Third-Party Services**
- Cloudinary (Image hosting)
- Paystack (Payment processing - ready to integrate)
- Google OAuth

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database
- Cloudinary account (for image uploads)
- Google OAuth credentials (optional)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/listingng.git
cd listingng
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**

Create a `.env` file in the root directory:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/listingng?schema=public"

# NextAuth
NEXTAUTH_SECRET="your-nextauth-secret-here"
NEXTAUTH_URL="http://localhost:3000"

# Google OAuth (optional)
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# Cloudinary
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="your-cloud-name"
CLOUDINARY_API_KEY="your-api-key"
CLOUDINARY_API_SECRET="your-api-secret"

# Paystack (optional)
NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY="your-paystack-public-key"
PAYSTACK_SECRET_KEY="your-paystack-secret-key"

# Site URL
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

4. **Set up the database**

```bash
# Push the schema to your database
npm run db:push

# Seed the database with initial categories
npm run db:seed
```

5. **Run the development server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Default Admin Credentials

After seeding, you can login as admin:
- Email: `admin@listing.ng`
- Password: `admin123`

**Important**: Change this password immediately in production!

## Project Structure

```
listingng/
├── prisma/
│   ├── schema.prisma       # Database schema
│   └── seed.ts            # Database seeding script
├── src/
│   ├── app/
│   │   ├── (auth)/        # Authentication pages
│   │   ├── admin/         # Admin panel
│   │   ├── ads/           # Ad pages (listing, detail, new)
│   │   ├── api/           # API routes
│   │   ├── categories/    # Category pages
│   │   ├── dashboard/     # User dashboard
│   │   ├── layout.tsx     # Root layout
│   │   ├── page.tsx       # Homepage
│   │   ├── sitemap.ts     # Dynamic sitemap
│   │   └── robots.ts      # Robots.txt
│   ├── components/
│   │   ├── ads/           # Ad-related components
│   │   ├── categories/    # Category components
│   │   ├── layout/        # Layout components (Header, Footer)
│   │   └── providers/     # Context providers
│   └── lib/
│       ├── auth.ts        # NextAuth configuration
│       ├── cloudinary.ts  # Cloudinary setup
│       ├── locations.ts   # Nigerian states/cities
│       ├── prisma.ts      # Prisma client
│       └── utils.ts       # Utility functions
├── public/               # Static assets
├── .env.example         # Environment variables template
├── next.config.js       # Next.js configuration
├── tailwind.config.ts   # Tailwind CSS configuration
└── tsconfig.json        # TypeScript configuration
```

## Database Schema

The application uses the following main models:

- **User** - User accounts and profiles
- **Ad** - Classifieds listings
- **Category** - Main categories
- **SubCategory** - Subcategories
- **Message** - User-to-user messages
- **Favorite** - Saved ads
- **Review** - User ratings and reviews
- **Payment** - Payment transactions

See `prisma/schema.prisma` for the complete schema.

## Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server

# Database
npm run db:push      # Push schema changes to database
npm run db:seed      # Seed database with initial data
npm run db:studio    # Open Prisma Studio

# Code Quality
npm run lint         # Run ESLint
```

## Key Features Explained

### Authentication
- Email/password authentication with bcrypt
- Google OAuth integration
- Protected routes with NextAuth middleware
- Role-based access control (USER, ADMIN, MODERATOR)

### Ad Management
- Multi-image upload with Cloudinary
- Rich ad details (title, description, price, condition)
- Location-based filtering (states and cities)
- Ad status management (PENDING, ACTIVE, SOLD, EXPIRED, REJECTED)
- View tracking

### Search & Filtering
- Full-text search
- Category filtering
- Location filtering
- Price range filtering
- Condition filtering
- Pagination

### Messaging
- Real-time messaging between buyers and sellers
- Message threading by ad
- Read/unread status
- Phone and WhatsApp integration

### Admin Features
- Ad moderation (approve/reject)
- User management
- Platform statistics
- Category management

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Database

For production, use:
- Vercel Postgres
- Supabase
- PlanetScale
- Railway
- Any PostgreSQL provider

### Image Storage

Configure Cloudinary for production or use alternatives:
- AWS S3
- Vercel Blob
- uploadthing

## Environment Variables for Production

Ensure all environment variables are set in your production environment:

- Database connection string
- NextAuth secret (use a strong random string)
- OAuth credentials
- Cloudinary credentials
- Payment gateway credentials
- Site URL

## Security Considerations

1. **Change default admin password** immediately
2. **Use strong NEXTAUTH_SECRET** (32+ characters)
3. **Enable HTTPS** in production
4. **Validate all user inputs** (already implemented with Zod)
5. **Rate limit API endpoints** (implement as needed)
6. **Regular security audits**

## Performance Optimization

- Server-side rendering for SEO
- Image optimization with Next.js Image
- Database query optimization with Prisma
- Lazy loading of images
- Code splitting

## Future Enhancements

Potential features to add:
- [ ] Email notifications
- [ ] SMS notifications
- [ ] Advanced analytics dashboard
- [ ] Chat/real-time messaging (Socket.io)
- [ ] Mobile app (React Native)
- [ ] Multi-language support
- [ ] Advanced payment integration
- [ ] User verification badges
- [ ] Auto-promote to social media
- [ ] Saved searches with alerts

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Support

For support, email support@listing.ng or create an issue in the repository.

## Acknowledgments

- Next.js team for the amazing framework
- Vercel for hosting and deployment
- Prisma for the excellent ORM
- All open-source contributors

---

Built with ❤️ for Nigeria by [Your Name]
