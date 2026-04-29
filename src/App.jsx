import './app.css';
import { Button } from './Button';
import { CustomButton } from './CustomButton';
import { LogButton } from './LogButton';

function App() {
  return (
    <div className='buttons'>
      <LogButton>
        <Button
          className='buttons-log-btn__btn'
          text='Нажми меня'
          onPress={() => console.log('Кнопка была нажата')}
        />
      </LogButton>
      <CustomButton>
        <Button
          className='buttons-custom-btn__btn'
          text='Сохранить'
          onPress={() => console.log('Сохраняем...')}
        />
      </CustomButton>
    </div>
  );
}

export default App;
