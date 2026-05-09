import { Update, Ctx, Start, Action, Hears } from 'nestjs-telegraf';
import { Context } from 'telegraf';
import { AppService } from './app.service';
import { Markup } from 'telegraf';

@Update()
export class AppUpdate {
  constructor(private readonly appService: AppService) {}

  @Start()
  async start(@Ctx() ctx: Context) {
    const tickets = this.appService.getTicketsList();
    
    // Создаем кнопки
    const buttons = tickets.map(ticket => 
      Markup.button.callback(`🎫 Билет ${ticket.id}`, `ticket_${ticket.id}`)
    );
    
    // Группируем по 3 кнопки в ряд
    const keyboardRows: any[] = [];
    for (let i = 0; i < buttons.length; i += 3) {
      keyboardRows.push(buttons.slice(i, i + 3));
    }
    
    const keyboard = Markup.inlineKeyboard(keyboardRows);

    await ctx.reply(
      '🎓 *Привет! Я твой экзаменационный помощник!*\n\n📋 *Выбери билет из списка:*',
      {
        parse_mode: 'Markdown',
        ...keyboard,
      }
    );
  }

  @Action(/ticket_(\d+)/)
  async onTicket(@Ctx() ctx: Context) {
    // Получаем ID билета из callback data
    const callbackData = (ctx.callbackQuery as any).data;
    const ticketId = parseInt(callbackData.split('_')[1]);
    const ticket = this.appService.getTicketById(ticketId);

    if (ticket) {
      const answers = this.appService.formatTicketAnswers(ticket);
      await ctx.reply(answers, { parse_mode: 'Markdown' });
    } else {
      await ctx.reply('❌ Билет не найден. Используйте /start');
    }
    
    await ctx.answerCbQuery();
  }

  @Hears(/.*/)
  async onMessage(@Ctx() ctx: Context) {
    await ctx.reply('📌 Используйте команду /start для выбора билета');
  }
}