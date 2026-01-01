# Migration Guide to New Folder Structure

This guide explains how to migrate from the original folder structure to the new feature-based organization.

## Current Progress

We've started restructuring the React application using a feature-based folder organization. This approach offers better separation of concerns, makes the codebase more maintainable, and provides a clearer structure as the application grows.

So far, we've:

1. Created the new folder structure
2. Implemented MainLayout component that includes Navbar and Footer
3. Updated key components:
   - Moved AuthProvider to context directory
   - Moved Cart and Wishlist to features directory
   - Moved Products to features directory
   - Moved Navbar and Footer to shared layouts directory
4. Updated imports in App.js to use new component locations
5. Implemented nested routes using React Router's outlet for the main layout
6. Removed duplicate components that have been successfully migrated

### Files that have been migrated:

- ✅ src/components/Auth/AuthProvider.js → src/context/AuthContext.js
- ✅ src/components/Cart/ → src/features/cart/components/
- ✅ src/components/Wishlist/ → src/features/wishlist/components/
- ✅ src/components/Navbar/ → src/shared/layouts/navigation/
- ✅ src/components/Footer/ → src/shared/layouts/footer/
- ✅ src/components/Products/ → src/features/products/components/
- ✅ src/components/FeatureProduct/ → src/features/products/components/listing/

## Migration Steps for Developers

### 1. Use New Folders for New Code

For any new features or components:

- Add new components to the appropriate feature folder
- Follow the pattern established in the existing features
- Use the shared components and hooks from the `shared` directory

### 2. Gradual Migration of Existing Files

When working on existing code:

1. If modifying a component, consider moving it to its proper location in the new structure:
   - Auth components → `src/features/auth/components/`
   - Cart components → `src/features/cart/components/`
   - Product components → `src/features/products/components/`
   - User profile components → `src/features/user/components/`
   - Wishlist components → `src/features/wishlist/components/`
   - Seller components → `src/features/seller/components/`
   - Common UI components → `src/shared/components/ui/`
   - Layout components → `src/shared/layouts/`

2. Update imports in the files you modify:
   ```js
   // Old
   import SomeComponent from '../../components/SomeFolder/SomeComponent';
   
   // New
   import SomeComponent from '../../features/featureName/components/SomeComponent';
   // or
   import SomeComponent from '../../shared/components/SomeComponent';
   ```

3. Test your changes thoroughly before committing

### 3. App.js Migration

The `App.js` file has many imports from the old structure. When updating routes:

1. Update imports to point to new locations
2. Consider grouping routes by feature for better organization
3. Introduce layout components to reduce repetition

Example:
```js
// Old
import ProfilePage from './components/Profile/ProfilePage';

// New
import ProfilePage from './features/user/components/profile/ProfilePage';
```

### 4. Final Phase - Removing Old Structure

Once all components have been migrated to the new structure:

1. Update all remaining imports
2. Remove the original component files from the old folders
3. Remove empty old folders

## New Structure Overview

```
src/
├── features/         # Feature-based modules
│   ├── auth/         # Authentication
│   ├── products/     # Products
│   ├── cart/         # Cart
│   ├── wishlist/     # Wishlist
│   ├── user/         # User profiles
│   ├── seller/       # Seller dashboard
│   └── ...
├── services/         # Application services
│   ├── api/          # API setup and interceptors
│   └── auth/         # Authentication service
├── shared/           # Shared code across features
│   ├── components/   # Shared UI components
│   ├── hooks/        # Shared custom hooks
│   ├── layouts/      # Layout components
│   └── constants/    # Application constants
└── utils/            # Utility functions
```

## Benefits of This Approach

- **Improved organization** - Code related to the same feature is grouped together
- **Better scalability** - Easier to add new features without cluttering existing code
- **Clearer boundaries** - Clear separation between features
- **Improved reusability** - Common components and hooks in shared directories
- **Easier to understand** - New developers can understand the codebase more quickly 