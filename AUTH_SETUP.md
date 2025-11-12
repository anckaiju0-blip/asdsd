# Authentication System Setup Guide

## Overview

A comprehensive role-based authentication system has been implemented for all platform users:
- **Students**: View and share their credentials
- **Institutions**: Issue credentials (requires admin approval)
- **Admins**: Manage users and authorize blockchain access
- **Verifiers**: Verify credential authenticity

## Features Implemented

### 1. User Authentication
- Email/password signup and login using Supabase Auth
- Automatic profile creation on signup
- Role-based access control
- Protected routes for each user type

### 2. User Roles

**Student**
- Can view all their credentials
- Can share credentials via QR codes and time-limited links
- Can view credential history and audit trails

**Institution**
- Can issue credentials to students (after approval)
- Requires admin approval before accessing institution dashboard
- Must connect MetaMask wallet for blockchain operations

**Verifier**
- Can verify credentials shared by students
- Access to verification portal
- View credential authenticity and blockchain proof

**Admin**
- Full access to all portals
- Can approve/revoke institution accounts
- Can authorize institutions on the blockchain
- User management dashboard

### 3. Database Schema

**user_profiles table**
- `id` - UUID (references auth.users)
- `email` - User's email address
- `role` - User role (student/institution/admin/verifier)
- `full_name` - User's full name
- `wallet_address` - Ethereum wallet address (for blockchain operations)
- `organization_name` - Institution/organization name
- `is_approved` - Approval status for institutions
- `created_at` - Account creation timestamp
- `updated_at` - Last update timestamp

### 4. Row Level Security (RLS) Policies

All policies ensure:
- Users can only read their own profile
- Approved institutions are visible to all users
- Verifiers are visible to all users
- Users cannot change their own role or approval status
- Only admins can approve institutions and modify roles

### 5. User Interface

**Login/Signup Flow**
1. User lands on authentication page
2. Can choose to login or signup
3. During signup, selects role and provides required information
4. After successful authentication, redirected to role-based dashboard

**Role Selection Dashboard**
- Users see only the portals they have access to
- Clean, intuitive interface showing role badge
- Quick access to all authorized sections
- Sign out option readily available

## How to Use

### For First-Time Setup

1. **Create Admin Account**
   ```
   - Sign up with role: "Admin"
   - This account will have full system access
   ```

2. **Admin Creates Institution Accounts**
   ```
   - Institutions sign up with their organization details
   - Admin approves institutions via User Management tab
   - Once approved, institutions can issue credentials
   ```

3. **Students Register**
   ```
   - Students sign up with role: "Student"
   - Connect MetaMask wallet to receive credentials
   - View and share credentials from student wallet
   ```

4. **Verifiers Register**
   ```
   - Employers/Universities sign up as "Verifier"
   - Access verification portal to verify credentials
   ```

### Admin Workflow

1. **User Management**
   - Navigate to Admin Panel
   - Select "User Management" tab
   - View all registered users
   - Approve/revoke institution accounts

2. **Blockchain Authorization**
   - Navigate to Admin Panel
   - Select "Blockchain Authorization" tab
   - Authorize institution wallet addresses on smart contract
   - This allows institutions to mint credentials on blockchain

### Institution Workflow

1. **Wait for Approval**
   - After signup, institution sees "Approval Pending" message
   - Contact admin to approve account

2. **Issue Credentials**
   - Once approved, access Institution Dashboard
   - Connect MetaMask wallet
   - Fill credential details and upload document
   - Submit to mint credential on blockchain

### Student Workflow

1. **Connect Wallet**
   - Connect MetaMask wallet on student dashboard
   - Wallet address is automatically saved to profile

2. **View Credentials**
   - All credentials issued to wallet address are displayed
   - Toggle between 2D grid and 3D showcase views

3. **Share Credentials**
   - Generate QR codes for instant sharing
   - Create time-limited share links
   - Share with employers or universities

### Verifier Workflow

1. **Access Verification Portal**
   - No wallet connection required
   - Enter token ID or scan QR code

2. **Verify Credentials**
   - View credential details
   - Check blockchain proof
   - Confirm issuing institution
   - Verify document authenticity

## Security Features

1. **Authentication**
   - Secure email/password authentication
   - Session management via Supabase Auth
   - Automatic session refresh

2. **Authorization**
   - Role-based access control
   - Protected routes prevent unauthorized access
   - Institution approval workflow

3. **Data Protection**
   - Row Level Security on all database tables
   - Users can only access their own data
   - Admins have elevated permissions

4. **Audit Trail**
   - All actions logged in audit_logs table
   - Complete history of credential lifecycle
   - Traceable access patterns

## Technical Stack

- **Frontend**: React + TypeScript
- **Authentication**: Supabase Auth
- **Database**: Supabase PostgreSQL
- **Blockchain**: Ethereum (Sepolia testnet)
- **Storage**: IPFS (via Pinata)

## Environment Variables Required

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Testing the System

1. **Create Test Accounts**
   - Create one account for each role
   - Test role-based access restrictions

2. **Test Institution Approval**
   - Create institution account
   - Login as admin and approve it
   - Verify institution can now issue credentials

3. **Test Credential Flow**
   - Issue credential as institution
   - View as student
   - Share and verify as verifier

4. **Test Security**
   - Try accessing admin panel as student (should be blocked)
   - Try accessing institution dashboard before approval (should show pending message)
   - Verify RLS policies prevent data leakage

## Troubleshooting

**Issue: Can't login after signup**
- Check email confirmation settings in Supabase
- Email confirmation is disabled by default

**Issue: Institution can't issue credentials**
- Verify admin approved the institution account
- Check blockchain authorization is completed
- Ensure MetaMask is connected to Sepolia testnet

**Issue: Student can't see credentials**
- Verify wallet address matches the one used for issuance
- Check credentials were successfully minted on blockchain
- Refresh the page and reconnect wallet

## Future Enhancements

- Multi-factor authentication (MFA)
- Email verification workflow
- Password reset functionality
- Social login providers
- Bulk user imports for institutions
- Advanced role permissions (sub-roles)
