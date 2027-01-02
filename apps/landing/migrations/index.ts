import * as migration_20260207_133115 from './20260207_133115';
import * as migration_20260207_142705 from './20260207_142705';
import * as migration_20260207_144524 from './20260207_144524';
import * as migration_20260208_114302 from './20260208_114302';
import * as migration_20260208_121840_add_several_blocks from './20260208_121840_add_several_blocks';
import * as migration_20260208_130219_add_several_blocks from './20260208_130219_add_several_blocks';
import * as migration_20260209_081321_update_header_block from './20260209_081321_update_header_block';
import * as migration_20260213_202237 from './20260213_202237';
import * as migration_20260213_203124_update_parnership_block from './20260213_203124_update_parnership_block';
import * as migration_20260213_220434_add_gallery_block from './20260213_220434_add_gallery_block';
import * as migration_20260225_090230_add_contact_us_block from './20260225_090230_add_contact_us_block';
import * as migration_20260225_093130_move_header_globally from './20260225_093130_move_header_globally';
import * as migration_20260225_132615_remove_email_inputs from './20260225_132615_remove_email_inputs';
import * as migration_20260227_101043_add_button_href from './20260227_101043_add_button_href';
import * as migration_20260307_083011_smart_link_fields from './20260307_083011_smart_link_fields';
import * as migration_20260330_073839 from './20260330_073839';
import * as migration_20270101_094632_add_header_style from './20270101_094632_add_header_style';
import * as migration_20270101_095910_add_mcp_api_keys from './20270101_095910_add_mcp_api_keys';
import * as migration_20270101_144202_add_sky_hero_block from './20270101_144202_add_sky_hero_block';
import * as migration_20270101_163149_add_articles_and_seo from './20270101_163149_add_articles_and_seo';
import * as migration_20270101_170433_add_footer_variant from './20270101_170433_add_footer_variant';
import * as migration_20270101_171618_add_tab_symbol from './20270101_171618_add_tab_symbol';
import * as migration_20270101_195236_add_header_logo_text from './20270101_195236_add_header_logo_text';
import * as migration_20270101_205512_add_hero_picture from './20270101_205512_add_hero_picture';
import * as migration_20270102_162123_add_timer_page from './20270102_162123_add_timer_page';
import * as migration_20270102_163049_editable_blog_buttons_and_icons from './20270102_163049_editable_blog_buttons_and_icons';

export const migrations = [
  {
    up: migration_20260207_133115.up,
    down: migration_20260207_133115.down,
    name: '20260207_133115',
  },
  {
    up: migration_20260207_142705.up,
    down: migration_20260207_142705.down,
    name: '20260207_142705',
  },
  {
    up: migration_20260207_144524.up,
    down: migration_20260207_144524.down,
    name: '20260207_144524',
  },
  {
    up: migration_20260208_114302.up,
    down: migration_20260208_114302.down,
    name: '20260208_114302',
  },
  {
    up: migration_20260208_121840_add_several_blocks.up,
    down: migration_20260208_121840_add_several_blocks.down,
    name: '20260208_121840_add_several_blocks',
  },
  {
    up: migration_20260208_130219_add_several_blocks.up,
    down: migration_20260208_130219_add_several_blocks.down,
    name: '20260208_130219_add_several_blocks',
  },
  {
    up: migration_20260209_081321_update_header_block.up,
    down: migration_20260209_081321_update_header_block.down,
    name: '20260209_081321_update_header_block',
  },
  {
    up: migration_20260213_202237.up,
    down: migration_20260213_202237.down,
    name: '20260213_202237',
  },
  {
    up: migration_20260213_203124_update_parnership_block.up,
    down: migration_20260213_203124_update_parnership_block.down,
    name: '20260213_203124_update_parnership_block',
  },
  {
    up: migration_20260213_220434_add_gallery_block.up,
    down: migration_20260213_220434_add_gallery_block.down,
    name: '20260213_220434_add_gallery_block',
  },
  {
    up: migration_20260225_090230_add_contact_us_block.up,
    down: migration_20260225_090230_add_contact_us_block.down,
    name: '20260225_090230_add_contact_us_block',
  },
  {
    up: migration_20260225_093130_move_header_globally.up,
    down: migration_20260225_093130_move_header_globally.down,
    name: '20260225_093130_move_header_globally',
  },
  {
    up: migration_20260225_132615_remove_email_inputs.up,
    down: migration_20260225_132615_remove_email_inputs.down,
    name: '20260225_132615_remove_email_inputs',
  },
  {
    up: migration_20260227_101043_add_button_href.up,
    down: migration_20260227_101043_add_button_href.down,
    name: '20260227_101043_add_button_href',
  },
  {
    up: migration_20260307_083011_smart_link_fields.up,
    down: migration_20260307_083011_smart_link_fields.down,
    name: '20260307_083011_smart_link_fields',
  },
  {
    up: migration_20260330_073839.up,
    down: migration_20260330_073839.down,
    name: '20260330_073839',
  },
  {
    up: migration_20270101_094632_add_header_style.up,
    down: migration_20270101_094632_add_header_style.down,
    name: '20270101_094632_add_header_style',
  },
  {
    up: migration_20270101_095910_add_mcp_api_keys.up,
    down: migration_20270101_095910_add_mcp_api_keys.down,
    name: '20270101_095910_add_mcp_api_keys',
  },
  {
    up: migration_20270101_144202_add_sky_hero_block.up,
    down: migration_20270101_144202_add_sky_hero_block.down,
    name: '20270101_144202_add_sky_hero_block',
  },
  {
    up: migration_20270101_163149_add_articles_and_seo.up,
    down: migration_20270101_163149_add_articles_and_seo.down,
    name: '20270101_163149_add_articles_and_seo',
  },
  {
    up: migration_20270101_170433_add_footer_variant.up,
    down: migration_20270101_170433_add_footer_variant.down,
    name: '20270101_170433_add_footer_variant',
  },
  {
    up: migration_20270101_171618_add_tab_symbol.up,
    down: migration_20270101_171618_add_tab_symbol.down,
    name: '20270101_171618_add_tab_symbol',
  },
  {
    up: migration_20270101_195236_add_header_logo_text.up,
    down: migration_20270101_195236_add_header_logo_text.down,
    name: '20270101_195236_add_header_logo_text',
  },
  {
    up: migration_20270101_205512_add_hero_picture.up,
    down: migration_20270101_205512_add_hero_picture.down,
    name: '20270101_205512_add_hero_picture',
  },
  {
    up: migration_20270102_162123_add_timer_page.up,
    down: migration_20270102_162123_add_timer_page.down,
    name: '20270102_162123_add_timer_page',
  },
  {
    up: migration_20270102_163049_editable_blog_buttons_and_icons.up,
    down: migration_20270102_163049_editable_blog_buttons_and_icons.down,
    name: '20270102_163049_editable_blog_buttons_and_icons'
  },
];
