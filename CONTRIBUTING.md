# Contributing to CleanSkies Live

Thank you for your interest in contributing to CleanSkies Live! This document provides guidelines and information for contributors.

## 🚀 Getting Started

### Prerequisites
- Node.js 16 or higher
- npm or yarn
- Git

### Development Setup
1. Fork the repository
2. Clone your fork: `git clone https://github.com/Sleepy0gg/cleanskies-live.git`
3. Install dependencies: `npm install`
4. Start development server: `npm run dev`

## 🛠️ Development Guidelines

### Code Style
- Use functional components with hooks
- Follow React best practices
- Use Tailwind CSS for styling
- Write clean, readable code
- Add comments for complex logic

### File Structure
```
src/
├── components/          # Reusable UI components
├── features/           # Feature-specific components
├── pages/              # Route components
├── lib/                # Utilities and API integration
└── assets/             # Icons and static assets
```

### Naming Conventions
- Components: PascalCase (e.g., `WeatherHeader.jsx`)
- Files: camelCase (e.g., `realApi.js`)
- CSS classes: kebab-case (e.g., `card-panel`)

## 🐛 Bug Reports

When reporting bugs, please include:
- Clear description of the issue
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable
- Browser and OS information

## ✨ Feature Requests

For new features:
- Check existing issues first
- Provide clear use case
- Explain the benefit to users
- Consider implementation complexity

## 🔧 Pull Request Process

1. **Create a branch**: `git checkout -b feature/amazing-feature`
2. **Make changes**: Follow coding guidelines
3. **Test thoroughly**: Ensure all features work
4. **Commit changes**: Use clear commit messages
5. **Push to branch**: `git push origin feature/amazing-feature`
6. **Open Pull Request**: Provide detailed description

### Commit Message Format
```
type(scope): description

Examples:
feat(api): add OpenWeatherMap integration
fix(map): resolve marker positioning issue
docs(readme): update installation instructions
```

### Types
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Maintenance tasks

## 🧪 Testing

### Manual Testing
- Test all features in different browsers
- Verify responsive design on mobile/desktop
- Check API integrations work correctly
- Test offline functionality

### API Testing
- Verify all API keys work
- Test fallback behavior
- Check error handling
- Validate data formats

## 📝 Documentation

### Code Documentation
- Add JSDoc comments for functions
- Explain complex algorithms
- Document API integrations
- Update README for new features

### User Documentation
- Update README.md for new features
- Add screenshots for UI changes
- Document API key setup
- Provide troubleshooting guides

## 🎨 UI/UX Guidelines

### Design Principles
- Clean, modern interface
- Consistent color scheme
- Accessible design
- Mobile-first approach

### Component Guidelines
- Reusable components
- Props validation
- Error boundaries
- Loading states

## 🔒 Security

### API Keys
- Never commit API keys
- Use environment variables
- Document key requirements
- Provide fallback data

### Data Privacy
- Store data locally when possible
- Don't send sensitive data to servers
- Clear user data on request
- Follow privacy best practices

## 📋 Issue Labels

- `bug`: Something isn't working
- `enhancement`: New feature or request
- `documentation`: Documentation improvements
- `good first issue`: Good for newcomers
- `help wanted`: Extra attention needed
- `priority: high`: High priority
- `priority: low`: Low priority

## 🏷️ Release Process

1. Update version in package.json
2. Update CHANGELOG.md
3. Create release notes
4. Tag the release
5. Deploy to production

## 💬 Communication

- **GitHub Issues**: Bug reports and feature requests
- **GitHub Discussions**: General questions and ideas
- **Pull Requests**: Code changes and reviews

## 🙏 Recognition

Contributors will be recognized in:
- README.md contributors section
- Release notes
- Project documentation

## 📄 License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to CleanSkies Live! 🌍
