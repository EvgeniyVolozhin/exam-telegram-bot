import { Injectable } from '@nestjs/common';
import { ticketsData, Ticket } from './data';

@Injectable()
export class AppService {
  getTicketsList(): Ticket[] {
    return ticketsData;
  }

  getTicketById(id: number): Ticket | undefined {
    return ticketsData.find(ticket => ticket.id === id);
  }

  formatTicketAnswers(ticket: Ticket): string {
    let response = `📚 *Билет №${ticket.id}*\n\n`;
    ticket.questions.forEach((q, index) => {
      response += `*${index + 1}. ${q.text}*\n`;
      response += `${q.answer}\n\n`;
      response += `━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
    });
    return response;
  }
}