"use client";
import { useState, useEffect } from 'react';
import { Title, Text, Box, Container, Group, SimpleGrid, Card, Flex, Badge, Progress, Button, ThemeIcon, AppShell, ActionIcon, Modal, TextInput, Textarea } from '@mantine/core';
import { IconBriefcase, IconBarbell, IconInfoSquare, IconClock, IconChartRadar, IconTrophy, IconPlayerPlay, IconPlayerPause } from '@tabler/icons-react';

const SloganHeader = () => (
  <Box px="md" py="xl" style={{ position: 'relative', overflow: 'hidden', borderRadius: '0 0 24px 24px', backgroundColor: '#141517' }}>
    {/* Background Image Placeholder for NanoBanana Image #1 */}
    <Box 
      style={{
        position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
        backgroundImage: 'linear-gradient(45deg, rgba(0,0,0,0.9) 0%, rgba(20,20,20,0.6) 100%)',
        backgroundSize: 'cover', backgroundPosition: 'center', zIndex: 0
      }} 
    />
    <Box style={{ position: 'relative', zIndex: 1 }}>
      <Title order={1} size="h1" c="neon.4" style={{ letterSpacing: '-1px' }}>KNU COMPASS</Title>
      <Text c="white" mt="xs" size="sm" style={{ opacity: 0.9, lineHeight: 1.5, wordBreak: 'keep-all' }}>
        학생들의 다양한 라이프스타일과 학교 정보를 함께 반영하여, 각자에게 최적화된 자기 관리 방법을 추천해주는 스마트 캠퍼스 라이프 앱
      </Text>
    </Box>
  </Box>
);

const WorkTab = () => {
  const [timeLeft, setTimeLeft] = useState(1500); // 25 mins
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      if (interval) clearInterval(interval);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft]);

  const toggleTimer = () => setIsActive(!isActive);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <Box p="md" pb={100}>
      <Title order={2} size="h3" mb="md" c="white">공부 · 작업</Title>
      
      {/* NanoBanana Image #2 Placement */}
      <Card radius="md" p="0" mb="lg" style={{ position: 'relative', height: 140, overflow: 'hidden', border: '1px solid #373A40' }}>
        <Box 
          style={{
            position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
            backgroundImage: 'linear-gradient(to right, rgba(0,0,0,0.9), rgba(0,0,0,0.1))',
            backgroundSize: 'cover', backgroundPosition: 'center'
          }} 
        />
        <Flex direction="column" justify="center" h="100%" p="md" style={{ position: 'relative', zIndex: 1 }}>
          <Badge color="neon" variant="light" size="sm" mb={4} style={{ alignSelf: 'flex-start' }}>집중 모드</Badge>
          <Title order={3} c="white" size="h2" style={{ fontFamily: 'var(--font-oswald)' }}>{formatTime(timeLeft)}</Title>
          <Text size="xs" c="dimmed">25분 집중, 5분 휴식</Text>
          <ActionIcon onClick={toggleTimer} color="neon" variant="filled" size="lg" radius="xl" style={{ position: 'absolute', right: 16, bottom: 16 }}>
             {isActive ? <IconPlayerPause size={20} /> : <IconPlayerPlay size={20} />}
          </ActionIcon>
        </Flex>
      </Card>

      <SimpleGrid cols={2} spacing="md">
        <Card withBorder radius="md" p="md" bg="dark.8">
          <ThemeIcon size="lg" radius="md" color="neon" variant="light" mb="sm">
            <IconChartRadar size={20} />
          </ThemeIcon>
          <Text fw={700} c="white">SWOT 분석</Text>
          <Text size="xs" c="dimmed" mt={4}>나만의 강점 도출</Text>
        </Card>
        
        <Card withBorder radius="md" p="md" bg="dark.8" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <ThemeIcon size="lg" radius="md" color="neon" variant="light" mb="sm">
            <IconTrophy size={20} />
          </ThemeIcon>
          <Text fw={700} c="white">나의 레벨</Text>
          <Text size="xl" fw={900} c="neon.4" style={{ fontFamily: 'var(--font-oswald)' }}>Lv.8</Text>
        </Card>
      </SimpleGrid>

      <Card withBorder radius="md" p="md" bg="dark.8" mt="md">
        <Group justify="space-between" mb="xs">
          <Text fw={700} c="white">도서관 랭킹 (동일 과목)</Text>
          <Badge color="blue" variant="filled">상위 14%</Badge>
        </Group>
        <Text size="xs" c="dimmed" mb="md">이번 주 전공 과목 학우들과의 경쟁에서 우위를 점하세요!</Text>
        <Text size="sm" c="white" mb={4}>나의 체류 시간: 12h 30m</Text>
        <Progress value={70} color="neon" size="md" radius="xl" mb="sm" />
        <Text size="sm" c="dimmed">평균 체류 시간: 9h 15m</Text>
        <Progress value={45} color="gray.7" size="md" radius="xl" />
      </Card>
    </Box>
  );
};

interface Routine { id: string; name: string; details: string; }

const ExerciseTab = () => {
  const [modalOpened, setModalOpened] = useState(false);
  const [routines, setRoutines] = useState<Routine[]>([]);
  const [name, setName] = useState('');
  const [details, setDetails] = useState('');
  const [errorName, setErrorName] = useState(false);
  const [errorDetails, setErrorDetails] = useState(false);

  const handleSave = () => {
    let hasError = false;
    if (!name.trim()) { setErrorName(true); hasError = true; }
    if (!details.trim()) { setErrorDetails(true); hasError = true; }
    if (hasError) return;
    
    setRoutines([...routines, { id: Date.now().toString(), name, details }]);
    setModalOpened(false);
    setName(''); setDetails(''); setErrorName(false); setErrorDetails(false);
  };

  return (
  <Box p="md" pb={100}>
    <Title order={2} size="h3" mb="md" c="white">운동 · 루틴</Title>
    {/* NanoBanana Image #3 Placement */}
    <Card radius="md" p="xl" bg="dark.8" style={{ 
      backgroundImage: 'linear-gradient(to top, rgba(0,0,0,1), rgba(0,0,0,0.3))',
      backgroundSize: 'cover', backgroundPosition: 'center', height: 300, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
      border: '1px solid #373A40'
    }}>
      <Title order={3} c="white">JUST DO IT.</Title>
      <Text c="dimmed" size="sm" mt="xs">24시간 생활 루틴 계획표로 규칙적인 습관을 형성하세요.</Text>
      <Button mt="md" color="neon" c="black" fullWidth onClick={() => setModalOpened(true)}>루틴 생성하기</Button>
    </Card>

    <Modal opened={modalOpened} onClose={() => setModalOpened(false)} title={<Text fw={700}>새로운 루틴 만들기</Text>} centered p="lg">
      <TextInput label="루틴 이름" placeholder="예: 아침 30분 달리기" value={name} onChange={(e) => {setName(e.currentTarget.value); setErrorName(false);}} error={errorName && "루틴 이름을 입력해주세요"} mb="sm" data-autofocus />
      <Textarea label="루틴 상세" placeholder="무엇을 언제 할건가요?" value={details} onChange={(e) => {setDetails(e.currentTarget.value); setErrorDetails(false);}} error={errorDetails && "상세 내용을 입력해주세요"} mb="md" minRows={3} />
      <Button fullWidth color="neon" c="black" onClick={handleSave}>저장하기</Button>
    </Modal>

    {routines.map(rt => (
      <Card key={rt.id} withBorder radius="md" mt="md" bg="dark.8" style={{ wordBreak: 'break-word' }}>
        <Text fw={700} c="white">{rt.name}</Text>
        <Text size="sm" c="dimmed" mt={4}>{rt.details}</Text>
      </Card>
    ))}
  </Box>
  );
};

const InfoTab = () => (
  <Box p="md" pb={100}>
     <Title order={2} size="h3" mb="md" c="white">캠퍼스 정보</Title>
     {/* NanoBanana Image #4 Placement */}
     <Card radius="md" mb="md" style={{ 
      backgroundImage: 'linear-gradient(45deg, rgba(20,25,20,0.9), rgba(0,0,0,0.6))',
      backgroundSize: 'cover', backgroundPosition: 'center',
      border: '1px solid #373A40'
    }}>
      <Group mb="xs">
        <IconClock size={20} color="#beff00" />
        <Text fw={700} c="white">오늘의 일정 알림</Text>
      </Group>
      <Text size="sm" c="gray.4">시간표 연동 완료. 내일은 전공 2과목이 있습니다.</Text>
    </Card>

    <SimpleGrid cols={2} spacing="md">
      <Card withBorder radius="md" bg="dark.8">
        <Text fw={700} c="white" mb="xs">학식표 알리미</Text>
        <Text size="xs" c="dimmed">오늘의 메뉴 보기</Text>
      </Card>
      <Card withBorder radius="md" bg="dark.8">
         <Text fw={700} c="white" mb="xs">달구지 알림</Text>
         <Text size="xs" c="dimmed">도착 5분 전</Text>
      </Card>
    </SimpleGrid>
  </Box>
);

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<'work' | 'exercise' | 'info'>('work');

  return (
    <AppShell bg="#101113" style={{ maxWidth: 480, margin: '0 auto', position: 'relative', minHeight: '100vh', borderLeft: '1px solid #222', borderRight: '1px solid #222' }}>
      <SloganHeader />
      
      {activeTab === 'work' && <WorkTab />}
      {activeTab === 'exercise' && <ExerciseTab />}
      {activeTab === 'info' && <InfoTab />}

      {/* Bottom Navigation */}
      <Box style={{ 
        position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', 
        width: '100%', maxWidth: 480, backgroundColor: 'rgba(20, 21, 23, 0.85)', backdropFilter: 'blur(10px)',
        borderTop: '1px solid #333', padding: '16px 24px', paddingBottom: 'calc(16px + env(safe-area-inset-bottom))', zIndex: 100 
      }}>
        <Flex justify="space-around" align="center">
          <ActionIcon 
            variant="transparent" 
            size="xl"
            c={activeTab === 'work' ? 'neon.4' : 'gray.6'} 
            onClick={() => setActiveTab('work')}
            style={{ transition: 'all 0.2s', transform: activeTab === 'work' ? 'scale(1.15)' : 'scale(1)' }}
          >
            {/* Triangle for Work */}
            <svg width="28" height="28" viewBox="0 0 24 24" fill={activeTab === 'work' ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3l9 16H3z" />
            </svg>
          </ActionIcon>

          <ActionIcon 
            variant="transparent" 
            size="xl"
            c={activeTab === 'exercise' ? 'neon.4' : 'gray.6'} 
            onClick={() => setActiveTab('exercise')}
            style={{ transition: 'all 0.2s', transform: activeTab === 'exercise' ? 'scale(1.15)' : 'scale(1)' }}
          >
            {/* Circle for Exercise */}
            <svg width="26" height="26" viewBox="0 0 24 24" fill={activeTab === 'exercise' ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
            </svg>
          </ActionIcon>

          <ActionIcon 
            variant="transparent" 
            size="xl"
            c={activeTab === 'info' ? 'neon.4' : 'gray.6'} 
            onClick={() => setActiveTab('info')}
            style={{ transition: 'all 0.2s', transform: activeTab === 'info' ? 'scale(1.15)' : 'scale(1)' }}
          >
            {/* Star for Info */}
            <svg width="30" height="30" viewBox="0 0 24 24" fill={activeTab === 'info' ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          </ActionIcon>
        </Flex>
      </Box>
    </AppShell>
  );
}
