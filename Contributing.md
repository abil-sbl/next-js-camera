# Contributing to Camera Capture App

Thank you for your interest in contributing! This project welcomes all contributions.

## Getting Started

1. **Fork** the repository
2. **Clone** your fork: `git clone https://github.com/abil-sbl/next js camera.git`
3. **Create a branch**: `git checkout -b feature/your-feature`
4. **Make changes** and test them
5. **Commit**: `git commit -m 'Add your feature'`
6. **Push**: `git push origin feature/your-feature`
7. **Create a Pull Request**

## Code Standards

### Keep It Simple
- Component should stay **under 50 lines**
- Maintain readability and simplicity
- No unnecessary dependencies

### File Naming
- Components: PascalCase (`CameraCapture.jsx`)
- Utilities: camelCase (`utils.js`)
- Styles: kebab-case (`CameraCapture.css`)

### Commit Messages
- Use clear, descriptive messages
- Format: `Add feature` or `Fix bug` or `Update docs`
- Examples:
  - ✅ `Add photo filter support`
  - ✅ `Fix camera permission dialog`
  - ✅ `Update README with examples`
  - ❌ `changes` or `update`

## Types of Contributions

### Bug Reports
- Open an issue with **clear reproduction steps**
- Include browser and OS info
- Attach screenshots if possible

### Feature Requests
- Describe the feature clearly
- Explain the use case
- Keep it simple and lightweight

### Documentation
- Fix typos
- Improve clarity
- Add examples
- Update outdated info

### Code Improvements
- Better error handling
- Performance improvements
- Code cleanup
- Tests (if applicable)

## Style Guidelines

### JavaScript/React
```javascript
// Use arrow functions
const myFunction = () => {
  // code
};

// Use const for variables
const [state, setState] = useState(null);

// Use async/await
const startCamera = async () => {
  const stream = await navigator.mediaDevices.getUserMedia({ video: true });
};
```

### CSS
```css
/* Use the existing ID structure */
#camera-container { }
#btn-start { }

/* Keep it organized and simple */
#btn-start:hover {
  background-color: #16a34a;
}
```

## Before Submitting

- [ ] Code follows project style
- [ ] Component tested in multiple browsers
- [ ] No console errors or warnings
- [ ] Documentation updated if needed
- [ ] Component stays under 50 lines
- [ ] No unnecessary dependencies added

## Pull Request Process

1. **Title**: Clear, descriptive title
2. **Description**: Explain what changed and why
3. **Testing**: Describe how you tested the changes
4. **Screenshots**: Include if UI changes

### PR Title Format
- `[Feature] Add image filters`
- `[Fix] Camera permission handling`
- `[Docs] Update troubleshooting guide`
- `[Refactor] Simplify capture function`

### PR Description Template
```markdown
## What's Changed
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation update
- [ ] Performance improvement

## Testing
How was this tested?

## Checklist
- [ ] Component tested
- [ ] No new dependencies
- [ ] Follows style guide
```

## Questions?

- Check existing issues/discussions
- Open a new discussion
- Review the README thoroughly

## Code of Conduct

- Be respectful
- Provide constructive feedback
- Help others learn
- Report issues professionally

## Recognition

All contributors will be:
- Listed in CONTRIBUTORS.md
- Credited in commit messages
- Thanked in README

Thank you for making this project better!