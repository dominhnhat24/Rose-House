import { AppBar, Toolbar, Button, Box } from '@mui/material';
import { Link } from 'react-router-dom';
import PersonIcon from '@mui/icons-material/Person'; // Icon hình người cho nút đăng nhập
//import logoSvg from '@/assets/logo.svg'; // Đường dẫn tới file SVG logo của bạn

export default function Header() {
  return (
    <AppBar 
      position="sticky" 
      elevation={0} 
      sx={{ 
        backgroundColor: '#ffffff', 
        color: '#2d3748', 
        borderBottom: '1px solid #edf2f7' 
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', paddingX: { xs: 2, md: 8 }, minHeight: '80px' }}>
        
        {/* 1. Cụm Logo bên trái */}
        <Box 
          component={Link} 
          to="/" 
          sx={{ display: 'flex', alignItems: 'center', gap: 1.5, textDecoration: 'none' }}
        >
          {/* Nếu bạn dùng file SVG */}
          {/* <img src={logoSvg} alt="Rose House Logo" style={{ height: '40px' }} /> */}
        </Box>

        {/* 2. Cụm Menu ở giữa */}
        <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 4 }}>
          {['Trang chủ', 'Giới thiệu', 'Hình ảnh', 'Thông tin', 'Giá & Đặt phòng'].map((item, index) => {
            // Tạo đường dẫn tương ứng cho từng menu
            const paths = ['/', '/about', '/gallery', '/info', '/rooms'];
            return (
              <Button 
                key={item}
                component={Link} 
                to={paths[index]} 
                sx={{ 
                  color: '#4a5568', 
                  textTransform: 'none', 
                  fontSize: '15px',
                  fontWeight: 500,
                  '&:hover': { color: '#1b4332', backgroundColor: 'transparent' } 
                }}
              >
                {item}
              </Button>
            );
          })}
        </Box> 

        {/* 3. Cụm Nút Đăng nhập bên phải */}
        <Button 
          variant="contained" 
          component={Link} 
          to="/login"
          startIcon={<PersonIcon />}
          sx={{ 
            backgroundColor: '#1b4332', // Màu xanh đậm chuẩn trong ảnh
            color: '#ffffff',
            textTransform: 'none',
            borderRadius: '8px',
            paddingX: '20px',
            paddingY: '8px',
            fontWeight: 500,
            boxShadow: 'none',
            '&:hover': { 
              backgroundColor: '#2d6a4f',
              boxShadow: 'none' 
            }
          }}
        >
          Đăng nhập
        </Button>

      </Toolbar>
    </AppBar>
  );
}