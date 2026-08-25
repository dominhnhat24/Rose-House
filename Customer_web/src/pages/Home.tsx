import { Box, Container, Typography, Button, Card, CardContent, Avatar, Rating } from '@mui/material';
import PlayCircleIcon from '@mui/icons-material/PlayCircle';
import WifiIcon from '@mui/icons-material/Wifi';
import TvIcon from '@mui/icons-material/Tv';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import KitchenIcon from '@mui/icons-material/Kitchen';
import LocalParkingIcon from '@mui/icons-material/LocalParking';
import OutdoorGrillIcon from '@mui/icons-material/OutdoorGrill';
import LocalLaundryServiceIcon from '@mui/icons-material/LocalLaundryService';
import HotTubIcon from '@mui/icons-material/HotTub';

export default function Home() {
  return (
    <Box sx={{ backgroundColor: '#f9fafb', minHeight: '100vh', paddingBottom: 8 }}>
      
      {/* 1. HERO SECTION */}
      <Box 
        sx={{ 
          position: 'relative', 
          backgroundColor: '#1a202c', 
          color: '#fff', 
          paddingY: { xs: 8, md: 12 },
          backgroundImage: 'linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url("https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          textAlign: { xs: 'center', md: 'left' },
          paddingX: { xs: 2, md: 8 }
        }}
      >
        <Container maxWidth="lg">
          <Typography variant="h3" component="h1" sx={{ fontWeight: 'bold', mb: 2 }}>
            Chúng tôi là <br /> Rose House
          </Typography>
          <Typography variant="body1" sx={{ maxWidth: '500px', mb: 4, opacity: 0.9 }}>
            Một không gian nghỉ dưỡng giữa thiên nhiên, cách trung tâm Hà Nội chỉ 35km.
          </Typography>
          <Button 
            variant="contained" 
            sx={{ 
              backgroundColor: 'rgba(255, 255, 255, 0.2)', 
              backdropFilter: 'blur(10px)',
              color: '#fff',
              textTransform: 'none',
              borderRadius: '8px',
              '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.3)' }
            }}
          >
            Xem homestay
          </Button>
        </Container>
      </Box>

      {/* 2. QUICK BOOKING BAR */}
      <Container maxWidth="lg" sx={{ marginTop: '-40px', position: 'relative', zIndex: 10 }}>
        <Box 
          sx={{ 
            backgroundColor: '#fff', 
            borderRadius: '16px', 
            boxShadow: '0px 10px 30px rgba(0,0,0,0.1)', 
            padding: 3,
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            gap: 2,
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#1b4332' }}>450.000đ / 1 đêm</Typography>
            <Typography variant="caption" color="text.secondary">Giá áp dụng cho toàn bộ homestay</Typography>
          </Box>
          <Button 
            variant="contained" 
            sx={{ 
              backgroundColor: '#1b4332', 
              color: '#fff', 
              textTransform: 'none', 
              borderRadius: '8px',
              paddingX: 4,
              '&:hover': { backgroundColor: '#2d6a4f' }
            }}
          >
            Đặt phòng
          </Button>
        </Box>
      </Container>

      {/* 3. ABOUT SECTION */}
      <Container maxWidth="lg" sx={{ mt: 10 }}>
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 4, alignItems: 'center' }}>
          <Box sx={{ flex: 1 }}>
            <Typography variant="caption" sx={{ color: '#1b4332', fontWeight: 'bold', letterSpacing: 1 }}>VỀ ROSE HOUSE</Typography>
            <Typography variant="h4" sx={{ fontWeight: 'bold', my: 1, color: '#2d3748' }}>Giới thiệu về Rose House</Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              Rose House là một homestay riêng tư với không gian mở, bao quanh bởi núi rừng và cây xanh. Nơi đây mang đến cho bạn sự yên bình, riêng tư và thoải mái như ở chính ngôi nhà của mình.
            </Typography>
          </Box>
          <Box sx={{ flex: 1, width: '100%' }}>
            <Box 
              sx={{ 
                position: 'relative', 
                height: '300px', 
                backgroundColor: '#cbd5e0', 
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundImage: 'url("https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&q=80")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                width: '100%'
              }}
            >
              <PlayCircleIcon sx={{ fontSize: '64px', color: '#fff', cursor: 'pointer' }} />
            </Box>
          </Box>
        </Box>
      </Container>

      {/* 4. AMENITIES SECTION (Dùng Flexbox thay Grid) */}
      <Container maxWidth="lg" sx={{ mt: 10 }}>
        <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 4, color: '#2d3748' }}>Tiện nghi nổi bật</Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
          {[
            { icon: <WifiIcon />, label: 'WiFi miễn phí' },
            { icon: <TvIcon />, label: 'TV màn hình lớn' },
            { icon: <AcUnitIcon />, label: 'Điều hòa 2 chiều' },
            { icon: <KitchenIcon />, label: 'Bếp đầy đủ dụng cụ' },
            { icon: <LocalParkingIcon />, label: 'Bãi đỗ xe miễn phí' },
            { icon: <OutdoorGrillIcon />, label: 'BBQ ngoài trời' },
            { icon: <LocalLaundryServiceIcon />, label: 'Máy giặt' },
            { icon: <HotTubIcon />, label: 'Nước nóng 24/7' },
          ].map((item, idx) => (
            <Box 
              key={idx} 
              sx={{ 
                flex: { xs: '0 0 100%', sm: '0 0 calc(50% - 8px)', md: '0 0 calc(25% - 12px)' },
                display: 'flex', 
                alignItems: 'center', 
                gap: 1.5, 
                p: 2, 
                backgroundColor: '#fff', 
                borderRadius: '8px', 
                border: '1px solid #edf2f7',
                boxSizing: 'border-box'
              }}
            >
              <Box sx={{ color: '#1b4332' }}>{item.icon}</Box>
              <Typography variant="body2" sx={{ fontWeight: 500 }}>{item.label}</Typography>
            </Box>
          ))}
        </Box>
      </Container>

      {/* 5. TESTIMONIALS */}
      <Container maxWidth="lg" sx={{ mt: 10 }}>
        <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 4, textAlign: 'center', color: '#2d3748' }}>Khách hàng nói gì về Rose House</Typography>
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3 }}>
          {['Lan Anh', 'Minh Tuấn', 'Hoàng Yến'].map((name, idx) => (
            <Box key={idx} sx={{ flex: 1 }}>
              <Card sx={{ borderRadius: '16px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', height: '100%' }}>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <Avatar sx={{ backgroundColor: '#1b4332' }}>{name[0]}</Avatar>
                    <Box>
                      <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>{name}</Typography>
                      <Rating value={5} readOnly size="small" />
                    </Box>
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    "Không gian tuyệt vời, yên tĩnh và rất sạch sẽ. Chúng tôi đã có một kỳ nghỉ đáng nhớ!"
                  </Typography>
                </CardContent>
              </Card>
            </Box>
          ))}
        </Box>
      </Container>

    </Box>
  );
}