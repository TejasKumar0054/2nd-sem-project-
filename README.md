# 🛣️ Road Management System

A web-based application for calculating road maintenance priorities based on traffic, damage, and population ratings.

## 📋 Features

- **Dynamic Road Input**: Add/remove roads dynamically (not limited to 3)
- **Priority Calculation**: Automatic calculation using weighted formula
- **Smart Status Classification**: Categorizes roads as CRITICAL, HIGH, MEDIUM, or LOW priority
- **Data Persistence**: Saves road data to browser localStorage
- **Comprehensive Analytics**: 4 interactive pie charts for data visualization
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Input Validation**: Real-time validation with helpful error messages
- **Professional UI**: Modern, intuitive interface with gradient backgrounds

## 🧮 Priority Scoring Formula

```
Priority Score = (Traffic Rating × 0.5) + (Damage Rating × 0.3) + (Population Rating × 0.2)
```

### Status Ranges

- 🔴 **CRITICAL** (≥7.5): Needs urgent maintenance
- 🟠 **HIGH** (5.5 - 7.49): High priority maintenance
- 🟡 **MEDIUM** (3.5 - 5.49): Medium priority maintenance
- 🟢 **LOW** (<3.5): Low priority maintenance

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Node.js (optional, for local development with a server)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/road-management.git
   cd road-management
   ```

2. **Open in browser**
   - Simply open `index.html` in your web browser
   - Or use a local server:
     ```bash
     python -m http.server 8000
     # Then visit http://localhost:8000
     ```

## 📁 Project Structure

```
road-management/
├── index.html       # Main HTML structure
├── style.css        # Styling and layout
├── script.js        # Logic and interactivity
├── README.md        # This file
└── .gitignore       # Git ignore rules
```

## 💻 How to Use

1. **Add Roads**: Click "Add Road" to create input cards for each road
2. **Enter Data**: Fill in road name and ratings (0-10 scale) for:
   - Traffic Rating
   - Damage Rating
   - Population Rating
3. **Calculate**: Click "Calculate Priority" to see results
4. **View Results**: 
   - Results table sorted by priority
   - 4 interactive charts showing data distribution
5. **Reset**: Click "Reset All" to start over

## 🎨 Visualization

The system generates 4 charts:
1. **Traffic Rating Distribution** - Shows traffic patterns across roads
2. **Damage Rating Distribution** - Visualizes road conditions
3. **Population Rating Distribution** - Displays population impact
4. **Priority Score Distribution** - Shows priority rankings

## 📱 Responsive Breakpoints

- Desktop: Full multi-column layout
- Tablet (768px): Adjusted grid layouts
- Mobile (480px): Single column, touch-optimized buttons

## 🔒 Data Storage

Road data is automatically saved to browser localStorage:
- Persists across page refreshes
- Fully cleared when "Reset All" is clicked
- No external server required

## 🛠️ Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with flexbox and grid
- **JavaScript (ES6)**: Core logic and DOM manipulation
- **Chart.js**: Interactive data visualization
- **LocalStorage API**: Data persistence

## 🔄 Calculation Example

**Road: MG Road**
- Traffic Rating: 8
- Damage Rating: 7
- Population Rating: 6

**Priority Score** = (8 × 0.5) + (7 × 0.3) + (6 × 0.2) = 4.0 + 2.1 + 1.2 = **7.3** → 🟠 **HIGH**

## 📈 Future Enhancements

- [ ] Backend API integration for persistent storage
- [ ] Multi-user support with authentication
- [ ] Export data as PDF/CSV
- [ ] Historical trend analysis
- [ ] Map integration with road locations
- [ ] Admin dashboard for bulk operations
- [ ] Budget allocation calculator
- [ ] Real-time data syncing

## 🐛 Known Issues

None reported yet. Please open an issue if you find any bugs!

## 📝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Created as a road management priority calculator system.

## 📧 Support

For support, please create an issue on GitHub or contact the developer.

---

**Version**: 1.0.0  
**Last Updated**: 2026  
**Built with ❤️**
